import React from 'react';
import useAuth from '../../../Hooks/useAuth';
import toast from 'react-hot-toast';
import { FcGoogle } from 'react-icons/fc';

const GoogleLogin = () => {
    const { googleSign, setUser, setLoading } = useAuth();

    const handleGoogleLogin = () => {
      googleSign()
        .then((result) => {
          const user = result.user;
          setUser(user);
            toast.success("Login Success");
            
        })
        .catch((err) => {
          toast.error(err.message);
          console.error("Google Sign-in Error:", err);
        })
        .finally(() => {
          setLoading(false);
        });
    };
    return (
      <div>
        <div className="divider text-gray-400">Or</div>

        <button onClick={handleGoogleLogin} className="btn w-full bg-gray-100 text-black hover:bg-gray-200">
          <FcGoogle className="text-xl mr-2" />
          Continue with google
        </button>
      </div>
    );
};

export default GoogleLogin;