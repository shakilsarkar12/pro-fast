import React from 'react';
import useAuth from '../../../Hooks/useAuth';
import toast from 'react-hot-toast';

const FacebookLogin = () => {
    const { facebookSignin, setUser, setLoading } = useAuth();

    const handleFBLogin = () => {
        facebookSignin()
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
      <button onClick={handleFBLogin} className="btn bg-[#1A77F2] text-white border-[#005fd8]">
        <svg
          aria-label="Facebook logo"
          width="16"
          height="16"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
        >
          <path
            fill="white"
            d="M8 12h5V8c0-6 4-7 11-6v5c-4 0-5 0-5 3v2h5l-1 6h-4v12h-6V18H8z"
          ></path>
        </svg>
        Login with Facebook
      </button>
    );
};

export default FacebookLogin;