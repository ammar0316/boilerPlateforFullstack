import axios from "axios";
import React from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const logOutRes = await axios.get("http://localhost:3000/router/logout", {
        withCredentials: true,
      });

      toast.success(logOutRes.data.message);
      navigate("/logIn");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center sticky top-0 z-50">
      {/* Logo */}
      <div className="text-2xl font-bold text-purple-600">
        <Link to="/">MyApp</Link>
      </div>

      {/* Navigation Links */}
      <ul className="flex gap-6 text-gray-700 font-medium text-sm">
        <li>
          <Link to="/addPost" className="hover:text-purple-600 transition">Add Post</Link>
        </li>
        <li>
          <Link to="/" className="hover:text-purple-600 transition">Home</Link>
        </li>
        <li>
          <Link to="/getuser" className="hover:text-purple-600 transition">Get user</Link>
        </li>
        <li>
          <Link to="/add" className="hover:text-purple-600 transition">Upload</Link>
        </li>
        <li>
          <Link to="/signUp" className="hover:text-purple-600 transition">Sign Up</Link>
        </li>
        <li>
          <Link to="/logIn" className="hover:text-purple-600 transition">Sign In</Link>
        </li>
        <li>
          <Link to="/userDetails" className="hover:text-purple-600 transition">User Details</Link>
        </li>
      </ul>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700 transition text-sm"
      >
        Log Out
      </button>
    </nav>
  );
};

export default Navbar;
