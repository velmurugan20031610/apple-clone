import React, { useState } from "react";
import { FaApple } from "react-icons/fa";
import { FiMenu, FiX, FiSearch } from "react-icons/fi";
import { HiOutlineShoppingBag } from "react-icons/hi";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black text-white z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        
        {/* Apple Logo */}
        <div className="flex items-center space-x-2">
          <FaApple className="text-2xl text-white cursor-pointer" />
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 text-sm font-medium items-center">
          <li><a href="#" className="hover:text-gray-300">Store</a></li>
          <li><a href="#" className="hover:text-gray-300">Mac</a></li>
          <li><a href="#" className="hover:text-gray-300">iPad</a></li>
          <li><a href="#" className="hover:text-gray-300">iPhone</a></li>
          <li><a href="#" className="hover:text-gray-300">Watch</a></li>
          <li><a href="#" className="hover:text-gray-300">AirPods</a></li>
          <li><a href="#" className="hover:text-gray-300">Support</a></li>

          {/* Icons on desktop */}
          <li>
            <FiSearch className="text-lg cursor-pointer hover:text-gray-300" />
          </li>
          <li>
            <HiOutlineShoppingBag className="text-lg cursor-pointer hover:text-gray-300" />
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/95 text-center py-4 space-y-4 text-base font-medium">
          <a href="#" className="block hover:text-gray-300">Store</a>
          <a href="#" className="block hover:text-gray-300">Mac</a>
          <a href="#" className="block hover:text-gray-300">iPad</a>
          <a href="#" className="block hover:text-gray-300">iPhone</a>
          <a href="#" className="block hover:text-gray-300">Watch</a>
          <a href="#" className="block hover:text-gray-300">AirPods</a>
          <a href="#" className="block hover:text-gray-300">Support</a>

          {/* Icons inside mobile dropdown */}
          <div className="flex justify-center space-x-6 pt-4">
            <FiSearch className="text-xl cursor-pointer hover:text-gray-300" />
            <HiOutlineShoppingBag className="text-xl cursor-pointer hover:text-gray-300" />
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
