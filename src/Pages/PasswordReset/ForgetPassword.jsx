import { Link } from "react-router";

const ForgetPassword = () => {
  return (
    <div className="flex items-center justify-center bg-white px-4 py-8  font-medium">
      <div className="max-w-sm w-full space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-black">Forgot Password</h2>
          <p className="text-gray-600">
            Enter your email address and we’ll send you a reset link.
          </p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
              required
            />
          </div>

          <button
            type="submit"
            className="btn w-full bg-lime-300 text-black hover:bg-lime-400 border-none"
          >
            Send Reset Code
          </button>
        </form>

        <p className="text-sm text-gray-700">
          Remember your password?{" "}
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

export default ForgetPassword;
