import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { userLogin } from "../../lib/api/UserApi";
import { alertError, alertSuccess } from "../../lib/alert";

export default function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const response = await userLogin({
      name,
      password,
    });

    const responseBody = await response.json();

    if (response.status === 200) {
      await alertSuccess("Login successful!");

      await navigate({
        pathname: "/home",
      });
    } else {
      console.error("Login failed:", responseBody);
      await alertError("Login failed: " + responseBody.error);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-[440px] flex-col justify-center">
      <div className="mb-4 flex flex-col justify-center rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)] sm:p-9">
        <div className="mb-7 text-center">
          <p className="mb-2 text-sm font-bold tracking-wide text-[var(--primaryColor)]">VOCADIXI</p>
          <h1 className="mb-2">Welcome back</h1>
          <p className="text-sm text-slate-500">Sign in to sync your saved words and learning progress.</p>
        </div>
        <form onSubmit={handleSubmit} action="" method="post">
          <div className="mt-5 flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="name">Name</label>
            <input
              className="h-12 rounded-xl border border-[var(--border)] px-4 outline-none transition focus:border-[var(--primaryColor)] focus:ring-4 focus:ring-emerald-50"
              type="text"
              name="name"
              id="name"
              placeholder="you@gmail.com"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="mt-5 flex flex-col gap-2">
            <div className="flex justify-between">
              <label className="text-sm font-semibold text-slate-700" htmlFor="password">Password</label>
              <a
                href=""
              className="text-sm font-semibold text-[var(--primaryColor)]"
              >
                Forgot Password
              </a>
            </div>
            <input
              className="h-12 rounded-xl border border-[var(--border)] px-4 outline-none transition focus:border-[var(--primaryColor)] focus:ring-4 focus:ring-emerald-50"
              type="password"
              name="password"
              id="password"
              placeholder="input your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="mt-6 h-12 w-full cursor-pointer rounded-xl bg-[var(--primaryColor)] px-4 font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            Sign In
          </button>

          <div>
            <p className="mt-5 text-center text-sm text-slate-500">
              Belum punya akun ?{" "}
              <a
                href="register"
                className="font-bold text-[var(--primaryColor)]"
              >
                Register
              </a>
            </p>
          </div>
        </form>
      </div>
      <p className="text-center text-sm">
        By continuing, you agree to DixyPocket's{" "}
        <a href="#" className="text-[var(--primaryColor)]">
          Terms of Service & Privacy Policy.
        </a>
      </p>
    </div>
  );
}
