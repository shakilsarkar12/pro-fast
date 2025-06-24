import { NavLink } from "react-router";
import { FiArrowUpRight } from "react-icons/fi";
import logo from "../../assets/logo.png";
import UserProfileMenu from "./UserProfileMenu";
import useAuth from "../../Hooks/useAuth";
import NavMenu from "./NavMenu";
import { RiMenuLine } from "react-icons/ri";

const Navbar = () => {
  const { user } = useAuth();

  return (
    <div className="sticky top-4 z-50">
      <div className="navbar px-6 lg:py-3 bg-[#fff] rounded-xl shadow justify-between">
        {/* Logo */}
        <div>
          <NavLink
            to="/"
            className="text-2xl font-bold flex items-center gap-2 mt-2 ml-3 relative"
          >
            <img className="absolute -left-4 bottom-2 w-6" src={logo} alt="" />
            ProFast
          </NavLink>
        </div>

        {/* Nav Links (Desktop only) */}
        <ul className="hidden lg:flex items-center">
          <NavMenu />
        </ul>

        {/* Action Buttons (Desktop) */}
        {!user && (
          <div className="hidden lg:flex items-center gap-3 ml-6">
            <NavLink
              to="/signin"
              className="btn btn-primary btn-outline hover:text-white"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/signup"
              className="btn btn-primary border border-primary hover:bg-transparent hover:border text-white hover:text-primary"
            >
              Sign Up
            </NavLink>
            <button className="btn btn-circle border-none bg-black text-primary">
              <FiArrowUpRight size={25} />
            </button>
          </div>
        )}

        {user && (
          <div className="hidden lg:flex">
            <UserProfileMenu />
          </div>
        )}
        <div className="flex items-center justify-between gap-2 border border-gray-300 rounded-full p-1 lg:p-0 lg:border-none lg:hidden">
          {user && <UserProfileMenu />}
          {/* Mobile Dropdown */}
          <div>
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-circle">
                <RiMenuLine />
              </label>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 p-2 shadow space-y-2 bg-white rounded-box w-52 z-[100]"
              >
                <NavMenu />
                <li>
                  <NavLink to="/signin" className="btn btn-sm btn-outline mt-2">
                    Sign In
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/signup"
                    className="btn btn-sm btn-primary hover:bg-transparent text-black mt-2"
                  >
                    Be a rider
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
