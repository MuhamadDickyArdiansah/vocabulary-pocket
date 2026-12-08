import { Outlet } from "react-router";
import Navbar from "./navbar";

export default function HomeLayout() {
  return (
    <div>
      <Navbar />
      <div>
        <Outlet />
      </div>
    </div>
  );
}
