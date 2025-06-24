import React from 'react';
import logo from "../../../assets/logo.png";

const Logo = () => {
    return (
      <div className="flex items-center justify-center">
        <img className="w-8 mb-6 -mr-3" src={logo} alt="" />
        <span className="text-3xl font-bold text-white">Profost</span>
      </div>
    );
};

export default Logo;