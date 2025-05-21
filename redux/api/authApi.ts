import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { HttpMethod } from "@/constants/http";
import type { RootState } from "@/redux/store";
import {camelize} from "@/utility/camelize";
import {decamelize} from "@/utility/decamelize";
import {
   AccessTokenResponse,
   accessTokenResponseSchema,
   CheckAvailabilityRequest,
   CheckAvailabilityResponse,
   checkAvailabilityResponseSchema,
   LoginRequest,
   LoginResponse,
   loginResponseSchema,
   RefreshTokenRequest,
   RegisterRequest,
   RegisterResponse,
   registerResponseSchema
} from "@/schemas/authSchema";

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
      login: builder.mutation<LoginResponse, LoginRequest>({
         query: (body) => ({
            url: "/api/v1/users/login/",
            method: HttpMethod.POST,
            body: decamelize<LoginRequest>(body),
         }),
         transformResponse: (res) => {
            const camelized = camelize<LoginResponse>(res);
            return loginResponseSchema.parse(camelized);
         },
      }),
      register: builder.mutation<RegisterResponse, RegisterRequest> ({
         query: (body) => ({
            url: "/api/v1/users/register/",
            method: HttpMethod.POST,
            body: decamelize<RegisterRequest>(body)
         }),
         transformResponse: (res) => {
            const camelized = camelize<RegisterResponse>(res);
            return registerResponseSchema.parse(camelized);
         },
      }),
      refreshToken: builder.mutation<AccessTokenResponse, RefreshTokenRequest> ({
         query: (body) => ({
            url: "/api/v1/users/tokenRefresh/",
            method: HttpMethod.POST,
            body: decamelize<RefreshTokenRequest>(body),
         }),
         transformResponse: (res) => {
            const camelized = camelize<AccessTokenResponse>(res);
            return accessTokenResponseSchema.parse(camelized);
         },
      }),
      checkAvailability: builder.query<CheckAvailabilityResponse, CheckAvailabilityRequest>({
         query: ({ username, email }) => ({
            url: `/api/v1/users/check-availability/?username=${username}&email=${email}`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => {
            const camelized = camelize<CheckAvailabilityResponse>(res);
            return checkAvailabilityResponseSchema.parse(camelized);
         },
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
