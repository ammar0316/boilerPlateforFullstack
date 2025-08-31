
import React, { useEffect, useState } from 'react';
import { useAddPostMutation, useGetPostsQuery } from '../feature/apiSlice';
import toast from 'react-hot-toast';

function AddPostForm() {
  const [test, setTest] = useState('');
  const [testArray, setTestArray] = useState([]);

  const [addPost, { isLoading }] = useAddPostMutation();
  const { data, error, isLoading: loadingPosts, refetch } = useGetPostsQuery();


  useEffect(() => {
    if (data?.data) {
      setTestArray(data.data);
      console.log('Fetched:', data.data);
    }
  }, [data]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await addPost({ test }).unwrap();
      setTest('');
      toast.success(response.message || 'Post added successfully!');
      refetch(); // refresh posts after adding
    } catch (error) {
      toast.error('Failed to add post');
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto mt-6 p-6 bg-white rounded-xl shadow-md space-y-4 border border-gray-100"
      >
        <input
          type="text"
          placeholder="Enter post"
          value={test}
          onChange={(e) => setTest(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-2 px-4 rounded-md text-white font-semibold transition ${
            isLoading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isLoading ? 'Adding...' : 'Add Post'}
        </button>
      </form>

      <div className="mt-4">
        <h3 className="text-2xl font-semibold mb-4">Fetched Posts:</h3>

        {loadingPosts && <p className="text-gray-500">Loading...</p>}
        {error && <p className="text-red-500">Error loading posts</p>}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testArray.map((item, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-xl p-5 border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <p className="text-lg font-medium text-gray-800">{item.test}</p>
              <p className="text-sm text-gray-500 mt-2">
                <span className="font-semibold">Post Time:</span>{' '}
                {item.uploadedTime}
              </p>
              <p className="text-sm text-gray-500">
                <span className="font-semibold">Post Date:</span>{' '}
                {item.uploadedDate}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default AddPostForm;
