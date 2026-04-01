import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0c1421] text-white py-4 px-6 md:px-12 flex items-center justify-between font-sans">
      {/* Brand Logo */}
      <div className="flex items-center gap-2">
        <span className="text-xl md:text-2xl font-semibold tracking-tight text-white">
          <span className="text-white">T</span>
          ech<span className="bg-gradient-to-r from-[#4d9fdf] to-[#c296f8] bg-clip-text text-transparent">Nexus</span>
        </span>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm md:text-base text-gray-400 font-medium">
        <a href="#services" className="hover:text-white transition-colors duration-300">
          Services
        </a>
        <a href="#products" className="hover:text-white transition-colors duration-300">
          Products
        </a>
        <a href="#features" className="hover:text-white transition-colors duration-300">
          Features
        </a>
        <a href="#how-it-works" className="hover:text-white transition-colors duration-300">
          How It Works
        </a>
        <a href="#testimonials" className="hover:text-white transition-colors duration-300">
          Testimonials
        </a>
      </div>

      {/* CTA Button */}
      <div className="hidden md:block">
        <button className="bg-gradient-to-r from-[#8be9fd] to-[#bca6f2] text-[#0a1520] font-semibold py-2 px-6 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          Get Started
        </button>
      </div>

      {/* Mobile Menu Icon (Hamburger) - hidden on md+ screens */}
      <div className="block md:hidden">
        <button className="text-white focus:outline-none">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16m-7 6h7"
            ></path>
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;