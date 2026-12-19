import assert from "node:assert/strict";
import { Builder, By, until } from "selenium-webdriver";

const baseUrl = process.env.FRONTEND_URL ?? "http://localhost:5173";
const loginName = "test";
const loginPassword = "test";

describe("Vocadixi login", function () {
  this.timeout(30_000);

  let driver;

  beforeEach(async function () {
    driver = await new Builder().forBrowser("chrome").build();
  });

  afterEach(async function () {
    if (driver) await driver.quit();
  });

  it("logs in with valid credentials", async function () {
    if (!loginName || !loginPassword) {
      this.skip();
    }

    await driver.get(`${baseUrl}/auth/login`);
    await driver.wait(until.elementLocated(By.id("name")), 10_000);
    await driver.findElement(By.id("name")).sendKeys(loginName);
    await driver.findElement(By.id("password")).sendKeys(loginPassword);
    await driver.findElement(
      By.xpath("//button[@type='submit' and normalize-space()='Sign In']"),
    ).click();

    // Frontend menampilkan SweetAlert sebelum berpindah ke /home.
    await driver.wait(until.urlContains("/home"), 10_000);
    assert.match(await driver.getCurrentUrl(), /\/home/);
  });

  it("shows an error for invalid credentials", async function () {
    await driver.get(`${baseUrl}/auth/login`);
    await driver.wait(until.elementLocated(By.id("name")), 10_000);
    await driver.findElement(By.id("name")).sendKeys("akun-tidak-valid");
    await driver.findElement(By.id("password")).sendKeys("password-salah");
    await driver.findElement(
      By.xpath("//button[@type='submit' and normalize-space()='Sign In']"),
    ).click();

    const error = await driver.wait(
      until.elementLocated(By.css(".swal2-html-container")),
      10_000,
    );
    await driver.wait(until.elementIsVisible(error), 5_000);
    assert.match(await error.getText(), /Login failed/i);
  });
});
