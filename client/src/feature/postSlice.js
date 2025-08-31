
// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   userData: null, 
// };

//  const postSlice = createSlice({
//   name: "user",
//   initialState,
//   reducers: {
//     addUser: (state, action) => {
    
//       state.userData = action.payload;

//       console.log("User added to Redux store:", action.payload);
//     },
//     removeUser: (state) => {
//       state.userData = null;
//     //   console.log("User removed from Redux store");
//     },
//   },
// });

// export const { addUser, removeUser } = postSlice.actions;
// export default postSlice

// postSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Initial state
const initialState = {
  userData: null,
};

// Create slice
const postSlice = createSlice({
  name: "user", // slice name
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.userData = action.payload;
      console.log("User added to Redux store:", action.payload);
    },
    removeUser: (state) => {
      state.userData = null;
      console.log("User removed from Redux store");
    },
  },
});

// Export actions and reducer
export const { addUser, removeUser } = postSlice.actions;
export default postSlice;
