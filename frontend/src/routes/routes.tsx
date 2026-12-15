import { createBrowserRouter } from "react-router";

import LandingPage from "../pages/landing/landing-page";

import AuthLayout from "../components/layouts/AuthLayout";
import HomeLayout from "../components/layouts/HomeLayout";
import Register from "../pages/auth/register";
import Login from "../pages/auth/login";
import Home from "../pages/Home/home";
import Dictionary from "../pages/Home/dictionary";
import Saved from "../pages/Home/saved";
import Profile from "../pages/Home/profile/profile";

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
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        path: "home",
        Component: Home,
      },
      {
        path: "dictionary",
        Component: Dictionary,
      },
      {
        path: "saved",
        Component: Saved,
      },
      {
        path: "profile",
        Component: Profile,
      },
    ],
  },
]);
