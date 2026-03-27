import { signOut } from "firebase/auth";
import React from "react";
import { auth } from "../firebase";

const Navbar: React.FC = () => {
  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/login";
  };

  return (
    <div className="flex justify-between items-center bg-black text-white p-4 border-b border-gray-800">
      <input
        type="text"
        placeholder="Search..."
        className="bg-gray-800 px-4 py-2 rounded-lg outline-none text-white"
      />
      <div className="flex items-center gap-4">
        <div className="bg-gray-700 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold">
          A
        </div>
        <button onClick={handleLogout} className="bg-gray-800 px-4 py-2 rounded-lg hover:bg-gray-700">
          Sign out
        </button>
      </div>
    </div>
  );
};

export default Navbar;