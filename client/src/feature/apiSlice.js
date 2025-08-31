// // src/feature/apiSlice.js
// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// export const apiSlice = createApi({
//   reducerPath: 'api',
//   baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000/' }),
//   endpoints: (builder) => ({
//     addPost: builder.mutation({
//       query: (newPost) => ({
//         url: 'check/test', 
//         method: 'POST',
//         body: newPost,
//         headers: {
//           'Content-Type': 'application/json',
//         },
//       }),
//     }),

//      getPosts: builder.query({
//       query: () => 'check/getTest/', 
//     }),
//   }),
// });

// export const { useAddPostMutation  , useGetPostsQuery} = apiSlice;



// src/feature/apiSlice.js


import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000/' }),
  endpoints: (builder) => ({
    // ✅ POST method
    addPost: builder.mutation({
      query: (newPost) => ({
        url: 'check/test',
        method: 'POST',
        body: newPost,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),

    // ✅ GET method — fixed path
     getPosts: builder.query({
      query: () => 'check/get', 
    }),
     getuser: builder.query({
      query: () => 'user/get', 
    }),
  }),
});

export const { useAddPostMutation, useGetPostsQuery, useGetuserQuery } = apiSlice;
