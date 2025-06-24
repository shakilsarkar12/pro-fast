import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root/Root";
import Home from "../Pages/Home/Home";
import Authentication from "../Layout/Authentication/Authentication";
import SignIn from "../Pages/SignIn/SignIn";
import SignUp from "../Pages/SignUp/SignUp";
import ForgetPassword from "../Pages/PasswordReset/ForgetPassword";
import EnterCode from "../Pages/PasswordReset/EnterCode";
import ResetPassword from "../Pages/PasswordReset/ResetPassword";
import Coverage from "../Pages/Coverage/Coverage";
import BeaRider from "../Pages/BeaRider/BeaRider";
import Error404 from "../Pages/ErrorPage/Error404";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error404 />,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/coverage",
        Component: Coverage,
      },
      {
        path: "/be-a-rider",
        Component: BeaRider,
      },
    ],
  },
  {
    path: "/",
    Component: Authentication,
    errorElement: <Error />,
    children: [
      {
        path: "signin",
        Component: SignIn,
      },
      {
        path: "signup",
        Component: SignUp,
      },
      {
        path: "forgot-password",
        Component: ForgetPassword,
      },
      {
        path: "enter-code",
        Component: EnterCode,
      },
      {
        path: "reset-password",
        Component: ResetPassword,
      },
    ],
  },
]); 