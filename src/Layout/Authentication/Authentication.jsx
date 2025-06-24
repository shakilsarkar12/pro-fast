import React from "react";
import { Link, Outlet } from "react-router";
import authImg from "../../assets/authImage.png";
import FullLogo from "../../assets/Full-Logo.png";

const Authentication = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full grid grid-cols-2 rounded-2xl overflow-hidden">
        <div className="bg-white p-6">
          <Link to="/">
            <img src={FullLogo} alt="" />
          </Link>
          <Outlet />
        </div>
        <div className="flex items-center justify-center bg-[#FAFDF0]">
          <img className=" w-fit" src={authImg} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Authentication;
