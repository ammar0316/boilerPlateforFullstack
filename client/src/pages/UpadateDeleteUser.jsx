import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const UpdateDeleteUser = () => {
  const [test, setTest] = useState("");
  const [getData, setGetData] = useState([]);
  const [updateId, setUpdateId] = useState(null);

  // Fetch Data
  const handleGetData = async () => {
    try {
      const responData = await axios.get(`http://localhost:3000/check/get`);
      if (!responData) throw new Error("Data not found");
      setGetData(responData.data.addData);
    } catch (error) {
      toast.error("Error fetching data");
    }
  };

  useEffect(() => {
    handleGetData();
  }, []);

  // Enable update mode
  const handleUpdateId = (id, currentValue) => {
    setUpdateId(id);
    setTest(currentValue); // prefill input with current value
  };

  // Save updated data
  const handleUpdateGetData = async (id) => {
    try {
      const responseUpdate = await axios.put(
        `http://localhost:3000/check/update/${id}`,
        { test }
      );
      if (!responseUpdate) throw new Error("Data not updated");

      toast.success(responseUpdate.data.message);
      setUpdateId(null); // Exit update mode
      handleGetData(); // Refresh list
    } catch (error) {
      toast.error("Error updating data");
    }
  };

  // Delete data
  const handleDelete = async (id) => {
    try {
      const deleteResponse = await axios.delete(
        `http://localhost:3000/check/delete/${id}`
      );
      if (!deleteResponse) throw new Error("Data not found");

      toast.success(deleteResponse.data.message);
      setGetData((prev) => prev.filter((item) => item._id !== id)); // remove from state
    } catch (error) {
      toast.error("Error deleting data");
    }
  };

  return (
    <div className="p-4">
      {getData.map((item) => (
        <div key={item._id} className="flex items-center gap-3 mb-2">
          {updateId === item._id ? (
            <>
              <input
                type="text"
                value={test}
                onChange={(e) => setTest(e.target.value)}
                className="border rounded px-2 py-1 flex-1"
              />
              <button
                onClick={() => handleUpdateGetData(item._id)}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
              >
                Update Now
              </button>
              <button
                onClick={() => setUpdateId(null)}
                className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <p className="flex-1">{item.test}</p>
              <button
                onClick={() => handleUpdateId(item._id, item.test)}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
              >
                Update
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default UpdateDeleteUser;
