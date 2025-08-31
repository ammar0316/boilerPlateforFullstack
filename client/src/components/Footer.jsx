import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center text-gray-600 text-sm">
          <p className="mb-2 sm:mb-0">&copy; {new Date().getFullYear()} MyApp. All rights reserved.</p>

          <div className="flex space-x-4">
            <Link to="/" className="hover:text-purple-600 transition">Home</Link>
            <Link to="/about" className="hover:text-purple-600 transition">About</Link>
            <Link to="/contact" className="hover:text-purple-600 transition">Contact</Link>
            <Link to="/privacy" className="hover:text-purple-600 transition">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
