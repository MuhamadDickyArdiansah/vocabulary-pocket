import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="min-h-svh flex items-center bg-[var(--bg)] px-4 py-10">
      <main className="w-full flex-1">
        <Outlet />
      </main>
    </div>
  );
}
