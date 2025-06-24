import React from "react";
import { NavLink } from "react-router";

const NavMenu = () => {
  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "bg-primary text-white rounded-full px-4 py-1 font-semibold"
      : "px-4 py-1 font-semibold text-gray-600 hover:text-black";
  return (
    <>
      <li className="">
        <NavLink to="/" className={navLinkStyle}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/services" className={navLinkStyle}>
          Services
        </NavLink>
      </li>
      <li>
        <NavLink to="/coverage" className={navLinkStyle}>
          Coverage
        </NavLink>
      </li>
      <li>
        <NavLink to="/about" className={navLinkStyle}>
          About Us
        </NavLink>
      </li>
      <li>
        <NavLink to="/addaparcel" className={navLinkStyle}>
          Add A Parcel
        </NavLink>
      </li>
      <li>
        <NavLink to="/be-a-rider" className={navLinkStyle}>
          Be a Rider
        </NavLink>
      </li>
    </>
  );
};

export default NavMenu;
