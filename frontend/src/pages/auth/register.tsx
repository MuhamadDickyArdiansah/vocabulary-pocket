import { useState } from "react";
import { useNavigate } from "react-router";
import { userRegister } from "../../lib/api/UserApi";
import { alertError, alertSuccess } from "../../lib/alert";

export default function Register() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e: { preventDefault: () => void }) {
    e.preventDefault();

    const response = await userRegister({
      id: id,
      name: name,
      password: password,
    });

    const responseBody = await response.json();

    if (response.status === 200) {
      console.log(responseBody);
      await alertSuccess("Register successful! Please login to continue.");

      navigate("/login");
    } else {
      await alertError("Register failed: " + responseBody.error);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-[440px] flex-col justify-center">
      <div className="mb-4 flex flex-col justify-center rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)] sm:p-9">
        <div className="mb-7 text-center">
          <p className="mb-2 text-sm font-bold tracking-wide text-[var(--primaryColor)]">VOCADIXI</p>
          <h2 className="mb-2">Create your account</h2>
          <p className="text-sm text-slate-500">
            Start building your personal pocket dictionary.
          </p>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            className="border rounded-md px-3 py-2 "
            type="id"
            hidden
            name="id"
            value={id}
            id="id"
            onChange={() => setId(id + 1)}
          />
          <div className="mt-5 flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="username">Name</label>
            <input
              className="h-12 rounded-xl border border-[var(--border)] px-4 outline-none transition focus:border-[var(--primaryColor)] focus:ring-4 focus:ring-emerald-50"
              type="name"
              name="name"
              value={name}
              id="name"
              placeholder="john.due"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <div className="flex justify-between">
              <label className="text-sm font-semibold text-slate-700" htmlFor="password">Password</label>
            </div>
            <input
              className="h-12 rounded-xl border border-[var(--border)] px-4 outline-none transition focus:border-[var(--primaryColor)] focus:ring-4 focus:ring-emerald-50"
              type="password"
              name="password"
              value={password}
              id="password"
              placeholder="input your password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="mt-6 h-12 w-full cursor-pointer rounded-xl bg-[var(--primaryColor)] px-4 font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            Sign Up
          </button>

          <div>
            <p className="mt-5 text-center text-sm text-slate-500">
              Sudah punya akun ?{" "}
              <a href="login" className="font-bold text-[var(--primaryColor)]">
                Login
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
