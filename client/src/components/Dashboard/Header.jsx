import React from "react";
import { useAuth } from "../../contexts/AuthContext";
const Header = () => {
  const { logout, userData } = useAuth();
  return (
    <div className="z-20 bg-white fixed top-0 w-full flex items-center justify-between px-3 md:px-10 py-4 shadow-md">
      <div className="">
        <h1 className="text-2xl text-teal-700 font-semibold">Taskify</h1>
      </div>
      <div className="flex gap-4 items-center">
        <p className="font-medium capitalize text-gray-700">
          welcome {userData?.username}
        </p>
        <button
          onClick={logout}
          className="py-1 px-2 border border-gray-400 rounded cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Header;
