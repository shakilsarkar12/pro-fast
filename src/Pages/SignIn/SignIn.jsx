import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Link, Navigate, useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";
import GoogleLogin from "../../Layout/Authentication/SocialLogin/GoogleLogin";
import toast from "react-hot-toast";

const SignIn = () => {
  const [regLoading, setRegLoading] = useState(false);
  const [show, setShow] = useState(false);
  const { user, signInUser, setUser } = useAuth();
  const [errorMessage, setErrorMessage] = useState();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  if (user?.email) {
    return <Navigate to="/" />;
  }
  const onSubmit = (data) => {
    setRegLoading(true)
    const { email, password } = data;
    signInUser(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);
        toast.success("Login Success !");
        navigate("/");
        setRegLoading(false)
      })
      .catch((err) => {
        setErrorMessage(err.message);
      });
  };

  return (
    <div className="flex items-center justify-center bg-white px-4 py-8  font-medium">
      <div className="max-w-sm w-full space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-secondary">Welcome Back</h2>
          <p className="text-secondary">Login with Profast</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              {...register("email", { required: true })}
              placeholder="Email"
              className="input w-full focus:outline-none focus:border-primary focus:shadow-none"
            />
            {errors?.email?.type === "required" && (
              <span className="text-red-400 text-xs">Email is required *</span>
            )}
          </div>

          {/* Password */}
          <div className="relative h-fit">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type={show ? "text" : "password"}
              {...register("password", { required: true })}
              placeholder="Password"
              className="input w-full focus:outline-none focus:border-primary focus:shadow-none mb-2"
            />
            <button
              className="absolute right-4 z-10 translate-y-1/2 cursor-pointer"
              type="button"
              onClick={() => setShow(!show)}
            >
              {show ? <IoMdEye size={20} /> : <IoMdEyeOff size={20} />}
            </button>
            {errors?.password?.type === "required" && (
              <span className="text-red-400 text-xs">
                Password is required *
              </span>
            )}
          </div>

          {/* Forgot password */}
          <div className="text-sm">
            <Link to="/forgot-password" className="text-gray-400 underline">
              Forget Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={regLoading}
            className="btn w-full bg-lime-300 text-black hover:bg-lime-400 border-none disabled:bg-gray-700"
          >
            {regLoading ? (
              <span className="loading loading-spinner text-primary"></span>
            ) : (
              "Sign In"
            )}
          </button>
          {errorMessage && (
            <span className="text-red-400 text-xs">{errorMessage}</span>
          )}
        </form>

        {/* Register Link */}
        <p className="text-sm text-gray-700">
          Don’t have any account?
          <Link
            to="/signup"
            className="text-lime-600 font-medium hover:underline ml-1"
          >
            Register
          </Link>
        </p>
        <GoogleLogin />
      </div>
    </div>
  );
};

export default SignIn;
