// store.js
import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../feature/apiSlice";

import postSlice from "../feature/postSlice";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
     user: postSlice.reducer, 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});
