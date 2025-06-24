import { useState } from "react";
import { Link } from "react-router";

const ResetPassword = () => {
  const [show, setShow] = useState(false);
  return (
    <div className="flex items-center justify-center bg-white px-4 py-8  font-medium">
      <div className="max-w-sm w-full space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-black">Reset Password</h2>
          <p className="text-gray-600">Reset your password</p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <input
              type={show ? "text" : "password"}
              placeholder="New Password"
              className="input w-full focus:outline-none focus:border-primary focus:shadow-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              type={show ? "text" : "password"}
              placeholder="Confirm Password"
              className="input w-full focus:outline-none focus:border-primary focus:shadow-none"
              required
            />
            <p className="text-gray-400 flex items-center gap-2 my-4 text-xs">
              <input
                onClick={() => setShow(!show)}
                type="checkbox"
                className="checkbox checkbox-xs checkbox-primary rounded-sm cursor-pointer"
              />
              Show Password
            </p>
          </div>

          <button
            type="submit"
            className="btn w-full bg-lime-300 text-black hover:bg-lime-400 border-none"
          >
            Reset Password
          </button>
        </form>

        <p className="text-sm text-gray-700">
          Know your password?
          <Link
            to="/signin"
            className="text-lime-600 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;
