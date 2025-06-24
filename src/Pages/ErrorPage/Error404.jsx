import React from "react";
import errorImg from "../../assets/error-image.png";
import Navbar from "../../Componets/Navbar/Navbar";
import Footer from "../../Componets/Footer/Footer";
import { Link, useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

const Error404 = () => {
  const navigate = useNavigate()
  return (
    <div className="mt-4">
      <Navbar />
      <div className="min-h-screen ">
        <div className="px-6 py-8 md:py-20 rounded-lg sm:rounded-xl md:rounded-2xl lg:rounded-3xl xl:rounded-4xl bg-white my-6">
          <div className="flex flex-col items-center justify-center gap-4">
            <img className="w-60" src={errorImg} alt="" />
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary font-medium"
              >
                <ArrowLeft size={20}/>
                Go Back
              </button>
              <Link
                to="/"
                className="px-4 py-2 rounded-lg bg-primary font-medium"
              >
                Go To Home
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Error404;
