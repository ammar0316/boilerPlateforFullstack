import React from "react";
import { useGetuserQuery } from "../feature/apiSlice";

const GetUser = () => {
  const { data, error, isLoading, refetch } = useGetuserQuery();

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-purple-50 px-4 py-8">
      <h2 className="text-3xl font-bold text-center text-purple-700 mb-10">
        Uploaded User Details
      </h2>

      {/* Loading State */}
      {isLoading && (
        <p className="text-center text-gray-500 text-lg">Loading users...</p>
      )}

      {/* Error State */}
      {error && (
        <p className="text-center text-red-500 text-lg">
          Failed to load users. Try again later.
        </p>
      )}

      {/* Data Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {data?.user?.length > 0 ? (
          data.user.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition duration-300"
            >
              <div className="mb-4">
                <img
                  src={`http://localhost:3000/userFile/${item.userUpload}`}
                  alt="Uploaded"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                {item.userName}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{item.userGender}</p>
            </div>
          ))
        ) : !isLoading && !error ? (
          <p className="text-center text-gray-500 col-span-full">
            No user data available.
          </p>
        ) : null}
      </div>
    </div>
  );
};

export default GetUser;
