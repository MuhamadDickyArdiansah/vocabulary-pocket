import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="bg-slate-100 h-svh flex items-center">
      <main className=" flex-1 ">
        <Outlet />
      </main>
    </div>
  );
}
