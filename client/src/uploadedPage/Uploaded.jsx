import axios from 'axios';
import React, { useRef, useState } from 'react';
import toast from 'react-hot-toast';

const Uploaded = () => {
  const [uploadImage, setUploadImage] = useState(null);
  const inputRef = useRef();

  const handleUpload = async () => {
    if (!uploadImage) {
      toast.error("Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append('file', uploadImage); // backend must expect 'file'

    try {
      const response = await axios.post("http://localhost:3000/file/upload", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (!response || response.status !== 200) {
        throw new Error("File not uploaded. Please try again.");
      }

      toast.success(response.data.message || "File uploaded successfully");

      // Clear file input
      setUploadImage(null);
      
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
        <h1 className="text-2xl font-bold text-center text-gray-700">Upload a File</h1>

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
          onClick={handleUpload}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
        >
          Upload
        </button>
      </div>
    </div>
  );
};

export default Uploaded;
