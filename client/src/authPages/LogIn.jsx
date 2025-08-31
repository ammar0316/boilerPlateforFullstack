import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const LogIn = () => {
 
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const navigate = useNavigate()

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/router/signIn', {
     
        userEmail,
        userPassword,
      },{
        withCredentials :true
      });
     

      if (!response ) {
        throw new Error('User not Log In, please try again');
      }

      toast.success(response.data.message);
      navigate("/")
     

      setUserEmail("")
      setUserPassword("")
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message);
      if(response.status === 401){
        navigate("/signUp")
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-200 via-pink-200 to-red-200 px-4">
      <form
        onSubmit={handleSignUp}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">Login Your Account</h2>

        

        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={userEmail}
          onChange={(e) => setUserEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={userPassword}
          onChange={(e) => setUserPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition duration-300"
        >
          Sign Up
        </button>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <a href="/signUp" className="text-purple-600 hover:underline">
            Sign In
          </a>
        </p>
      </form>
    </div>
  );
};

export default LogIn;
