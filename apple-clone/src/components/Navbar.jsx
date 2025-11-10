import React from "react";
import { FaApple } from "react-icons/fa"; // Apple logo icon

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black text-white z-50 shadow-md">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        
        {/* Apple logo */}
        <div className="flex items-center space-x-2">
          <FaApple className="text-2xl text-white" />
          <h1 className="text-lg font-semibold hidden sm:block">Apple</h1>
        </div>

        {/* Navigation links */}
        <ul className="flex space-x-6 text-sm sm:text-base">
          <li><a href="#" className="hover:text-gray-300">Store</a></li>
          <li><a href="#" className="hover:text-gray-300">Mac</a></li>
          <li><a href="#" className="hover:text-gray-300">iPad</a></li>
          <li><a href="#" className="hover:text-gray-300">iPhone</a></li>
          <li><a href="#" className="hover:text-gray-300">Watch</a></li>
          <li><a href="#" className="hover:text-gray-300">AirPods</a></li>
          <li><a href="#" className="hover:text-gray-300">Support</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
