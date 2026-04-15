import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full bg-black text-white fixed top-0 left-0 shadow-lg z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-5">

        <h1 className="text-2xl font-bold text-blue-400">
          Abrham Dev
        </h1>

        <ul className="flex gap-8 text-lg">
          <li className="hover:text-blue-400 cursor-pointer">Home</li>
          <li className="hover:text-blue-400 cursor-pointer">Projects</li>
          <li className="hover:text-blue-400 cursor-pointer">Skills</li>
          <li className="hover:text-blue-400 cursor-pointer">Contact</li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;