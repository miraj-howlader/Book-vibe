import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md w-full">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Left - Logo */}
        <div className="text-2xl font-bold text-blue-600">
          Book Vibe
        </div>

        {/* Middle - Menu (Desktop) */}
        <div className="hidden md:flex items-center text-center space-x-8 text-gray-700 font-medium">
          <NavLink to="/" className={({isActive}) => isActive ? " text-green-500 border  border-green-500 px-2 py-2 rounded-xl ":""}>Home</NavLink>
          <NavLink to="/books"  className={({isActive}) => isActive ? "text-green-500 border-green-500 border px-2 py-2 rounded-xl ":""}>Listed Books</NavLink>
          <NavLink to="/pages"  className={({isActive}) => isActive ? "text-green-500 border-green-500 border px-2 py-2 rounded-xl":""}>Pages to Read</NavLink>
        </div>

        {/* Right - Buttons (Desktop) */}
        <div className="hidden md:flex space-x-4">
          <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition">
            Login
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Sign Up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-4 space-y-4 shadow-md">
          
          <Link 
            to="/" 
            className="block text-gray-700 hover:text-blue-600"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>

          <Link 
            to="/listed-books" 
            className="block text-gray-700 hover:text-blue-600"
            onClick={() => setIsOpen(false)}
          >
            Listed Books
          </Link>

          <Link 
            to="/pages" 
            className="block text-gray-700 hover:text-blue-600"
            onClick={() => setIsOpen(false)}
          >
            Pages to Read
          </Link>

          {/* Mobile Buttons */}
          <div className="flex flex-col gap-2 pt-2">
            <button className="w-full px-4 py-2 border border-blue-600 text-blue-600 rounded-lg">
              Login
            </button>
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;