import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { HttpMethod } from "@/types/http";
import type {
   LoginRequestDto,
   RegisterRequestDto,
   LoginResponse,
   RegisterResponse,
   RefreshTokenDto,
   AccessTokenResponse,
   CheckAvailabilityResponse,
} from "@/types/auth";
import type { RootState } from "@/redux/store";
import {camelize} from "@/utility/camelize";
import {decamelize} from "@/utility/decamelize";

export const authApi = createApi({
   reducerPath: "authApi",
   baseQuery: fetchBaseQuery({
      baseUrl: process.env.EXPO_PUBLIC_API_BASE_URL,
      prepareHeaders: (headers, { getState }) => {
         const token = (getState() as RootState).auth.session?.token;
         if (token) headers.set("Authorization", `Bearer ${token}`);
         return headers;
      },
   }),
   endpoints: (builder) => ({
      login: builder.mutation<LoginResponse, LoginRequestDto>({
         query: (body) => ({
            url: "/api/v1/users/login/",
            method: HttpMethod.POST,
            body: decamelize<LoginRequestDto>(body),
         }),
         transformResponse: (res) => camelize<LoginResponse>(res),
      }),
      register: builder.mutation<RegisterResponse, RegisterRequestDto> ({
         query: (body) => ({
            url: "/api/v1/users/register/",
            method: HttpMethod.POST,
            body: decamelize<RegisterRequestDto>(body)
         }),
         transformResponse: (res) => camelize<RegisterResponse>(res),
      }),
      refreshToken: builder.mutation<AccessTokenResponse, RefreshTokenDto> ({
         query: (body) => ({
            url: "/api/v1/users/tokenRefresh/",
            method: HttpMethod.POST,
            body: decamelize<RefreshTokenDto>(body),
         }),
         transformResponse: (res) => camelize<AccessTokenResponse>(res),
      }),
      checkAvailability: builder.query<CheckAvailabilityResponse, { username: string; email: string }>({
         query: ({ username, email }) => ({
            url: `/api/v1/users/check-availability/?username=${username}&email=${email}`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => camelize<CheckAvailabilityResponse>(res),
      }),

   }),
});

export const {
   useLoginMutation,
   useRegisterMutation,
   useRefreshTokenMutation,
   useCheckAvailabilityQuery,
   useLazyCheckAvailabilityQuery,
} = authApi;
