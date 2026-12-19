import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router";
import Navbar from "./navbar";
import { sessionExpired } from "../../lib/alert";
import { getSession } from "../../lib/api/UserApi";

export default function HomeLayout() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;
    void getSession()
      .then(async (response) => {
        if (!active) return;
        if (response.ok) {
          setIsAuthenticated(true);
          return;
        }
        await sessionExpired();
        if (active) void navigate("/auth/login", { replace: true });
      })
      .catch(() => {
        if (active) void navigate("/auth/login", { replace: true });
      });
    return () => {
      active = false;
    };
  }, [navigate]);

  if (!isAuthenticated) return null;
  return (
    <div className="min-h-screen pb-24 pt-6 md:pt-28 md:pb-12">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
