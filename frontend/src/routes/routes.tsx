import { createBrowserRouter } from "react-router";

import LandingPage from "../pages/landing/landing-page";

import AuthLayout from "../components/layouts/AuthLayout";
import register from "../pages/auth/register";
import login from "../pages/auth/login";
import home from "../pages/Home/home";
import HomeLayout from "../components/layouts/HomeLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: login,
      },
      {
        path: "register",
        Component: register,
      },
    ],
  },
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        path: "home",
        Component: home,
      },
    ],
  },
]);
