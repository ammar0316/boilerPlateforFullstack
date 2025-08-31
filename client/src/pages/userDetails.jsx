import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../feature/postSlice";

const UserDetails = () => {
  const [uploadImage, setUploadImage] = useState(null);
  const [userName, setUserName] = useState("");
  const [userGender, setUserGender] = useState("");
  const dispatch = useDispatch()  
  const inputRef = useRef();

       const userData = useSelector((state) => state.user.userData); 
         console.log(userData)


  const handleUser = async () => {


    
    dispatch(addUser({ userName, userGender, fileName: uploadImage.name }));
    if (!uploadImage) {
      toast.error("Please give correct answer");
      return;
    }
    
    const formData = new FormData();
    formData.append("file", uploadImage); 
    formData.append("userName", userName);
   formData.append("userGender", userGender);
  
  

    try {
      const response = await axios.post(
        "http://localhost:3000/user/details",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (!response || response.status !== 200) {
        throw new Error("File not uploaded. Please try again.");
      }

      toast.success(response.data.message || "File uploaded successfully");

      // Clear file input
      setUploadImage(null);
      setUserName("")
      setUserGender("")
      if (inputRef.current) {
        inputRef.current.value = null;
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-white to-pink-100 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md space-y-6">
        <h1 className="text-2xl font-bold text-center text-gray-700">
          Upload user Details
        </h1>

        <input
          type="text"
          placeholder="user name"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />
        <select
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={userGender}
          onChange={(e) => setUserGender(e.target.value)}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <input
          ref={inputRef}
          type="file"
          onChange={(e) => setUploadImage(e.target.files[0])}
          className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4
                     file:rounded-lg file:border-0
                     file:text-sm file:font-semibold
                     file:bg-purple-100 file:text-purple-700
                     hover:file:bg-purple-200 cursor-pointer"
        />

        <button
          onClick={handleUser}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
        >
          Upload user Details
        </button>
      </div>
    </div>
  );
};

export default UserDetails;
