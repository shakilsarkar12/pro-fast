import React from 'react';
import useAuth from '../../Hooks/useAuth';

const UserProfileMenu = () => {
    const { user, setUser, signOutUser } = useAuth();
    const handleSignOut = () => {
      signOutUser().then(() => {
        setUser(null);
      });
    };
    return (
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button">
            <div className="">
              <img
                className="w-10 h-10 rounded-full"
                referrerPolicy="no-referrer"
                src={user?.photoURL}
                alt={user?.displayName}
              />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a>Profile</a>
            </li>
            <li>
              <a>Settings</a>
            </li>
            <li>
              <button onClick={handleSignOut}>Logout</button>
            </li>
          </ul>
        </div>
    );
};

export default UserProfileMenu;