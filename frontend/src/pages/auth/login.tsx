import { useState } from "react";
import { useNavigate } from "react-router";

export default function login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [_, setToken] = useState("");
  const navigate = useNavigate();

  return (
    <div className="flex flex-col max-w-sm mx-auto justify-center">
      <div className="shadow-md bg-white rounded-2xl mb-3 flex flex-col justify-center p-4">
        <div className="text-center ">
          <h3>Vocadixi</h3>
          <h1>Welcome</h1>
          <p className="text-md">Sign in to sync your saved words & streaks.</p>
        </div>
        <form action="" method="post">
          <div className="flex flex-col mt-4">
            <label htmlFor="email">Email</label>
            <input
              className="border rounded-md px-3 py-2"
              type="email"
              name="email"
              id="email"
              placeholder="you@gmail.com"
            />
          </div>
          <div className="flex flex-col mt-4">
            <div className="flex justify-between">
              <label htmlFor="password">Password</label>
              <a href="" className="text-blue-600">
                Forgot Password
              </a>
            </div>
            <input
              className="border rounded-md px-3 py-2"
              type="password"
              name="password"
              id="password"
              placeholder="input your password"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-3 bg-blue-600 text-white px-1 py-2 rounded-2xl "
          >
            Sign In
          </button>

          <div>
            <p>
              Belum punya akun ?{" "}
              <a href="register" className="font-bold text-blue-400">
                Register
              </a>
            </p>
          </div>
        </form>
      </div>
      <p className="text-center text-sm">
        By continuing, you agree to DixyPocket's{" "}
        <a href="#" className="text-blue-300">
          Terms of Service & Privacy Policy.
        </a>
      </p>
    </div>
  );
}
