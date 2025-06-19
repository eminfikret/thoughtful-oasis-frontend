import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "@/redux/store";
import { Tags } from "@/redux/constants/tags";

export const api = createApi({
   baseQuery: fetchBaseQuery({
      baseUrl: process.env.EXPO_PUBLIC_API_BASE_URL + "/api/v1",
      prepareHeaders: (headers, { getState }) => {
         const token = (getState() as RootState).auth.session?.token;
         if (token) headers.set("Authorization", `Bearer ${token}`);
         return headers;
      },
   }),
   tagTypes: Object.values(Tags),
   endpoints: () => ({}),
});