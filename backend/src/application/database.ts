import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config({ override: true });


export const pool = new Pool({
      user: `${process.env.USER}`,
      host: `${process.env.HOST}`,
      database: `${process.env.DATABASE}`,
      password: `${process.env.PASSWORD}`,
      port: Number(`${process.env.DB_PORT}`),
    });

pool.connect((err, client, release) => {
  if (err) {
    console.error("Error connecting database:", err.message);
    return;
  }

  console.log("Connected to database");
  release();
});
