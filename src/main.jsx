import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./Router/Router.jsx";
import "aos/dist/aos.css";
import Aos from "aos";
import AuthProvider from "./Context/AuthProvider/AuthProvider.jsx";
import { Toaster } from "react-hot-toast";

Aos.init();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <div className="max-w-[1500px] mx-auto  px-4 2xl:px-0 font-urbanist overflow-hidden">
        <RouterProvider router={router} />
        <Toaster position="top-center" />
      </div>
    </AuthProvider>
  </StrictMode>
);
