import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { userRegister } from "../../lib/api/UserApi";
import { alertError, alertSuccess } from "../../lib/alert";

export default function Register() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const response = await userRegister({ name: name.trim(), password });
      const responseBody = await response.json().catch(() => ({})) as { error?: string };

      // The API returns 201 Created when a new account is successfully stored.
      if (response.ok) {
        await alertSuccess("Register successful! Please login to continue.");
        void navigate("/auth/login", { replace: true });
      } else {
        await alertError("Register failed: " + (responseBody.error ?? `Request failed (${response.status})`));
      }
    } catch {
      await alertError("Could not connect to the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-[440px] flex-col justify-center">
      <div className="mb-4 flex flex-col justify-center rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)] sm:p-9">
        <div className="mb-7 text-center">
          <p className="mb-2 text-sm font-bold tracking-wide text-[var(--primaryColor)]">
            VOCADIXI
          </p>
          <h2 className="mb-2">Create your account</h2>
          <p className="text-sm text-slate-500">
            Start building your personal pocket dictionary.
          </p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mt-5 flex flex-col gap-2">
            <label
              className="text-sm font-semibold text-slate-700"
              htmlFor="name"
            >
              Name
            </label>
            <input
              className="h-12 rounded-xl border border-[var(--border)] px-4 outline-none transition focus:border-[var(--primaryColor)] focus:ring-4 focus:ring-emerald-50"
              type="text"
              name="name"
              value={name}
              id="name"
              autoComplete="username"
              required
              placeholder="john.due"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <div className="flex justify-between">
              <label
                className="text-sm font-semibold text-slate-700"
                htmlFor="password"
              >
                Password
              </label>
            </div>
            <input
              className="h-12 rounded-xl border border-[var(--border)] px-4 outline-none transition focus:border-[var(--primaryColor)] focus:ring-4 focus:ring-emerald-50"
              type="password"
              name="password"
              value={password}
              id="password"
              autoComplete="new-password"
              required
              placeholder="input your password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 h-12 w-full cursor-pointer rounded-xl bg-[var(--primaryColor)] px-4 font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-wait disabled:opacity-60"
          >
            {isSubmitting ? "Creating account..." : "Sign Up"}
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
