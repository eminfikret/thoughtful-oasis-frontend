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
import {camelize} from "@/utility/camelize";
import {decamelize} from "@/utility/decamelize";
import { api } from "./api";

export const authApi = api.injectEndpoints({
   endpoints: (builder) => ({
      login: builder.mutation<LoginResponse, LoginRequestDto>({
         query: (body) => ({
            url: "/users/login/",
            method: HttpMethod.POST,
            body: decamelize<LoginRequestDto>(body),
         }),
         transformResponse: (res) => camelize<LoginResponse>(res),
      }),
      register: builder.mutation<RegisterResponse, RegisterRequestDto> ({
         query: (body) => ({
            url: "/users/register/",
            method: HttpMethod.POST,
            body: decamelize<RegisterRequestDto>(body)
         }),
         transformResponse: (res) => camelize<RegisterResponse>(res),
      }),
      refreshToken: builder.mutation<AccessTokenResponse, RefreshTokenDto> ({
         query: (body) => ({
            url: "/users/tokenRefresh/",
            method: HttpMethod.POST,
            body: decamelize<RefreshTokenDto>(body),
         }),
         transformResponse: (res) => camelize<AccessTokenResponse>(res),
      }),
      checkAvailability: builder.query<CheckAvailabilityResponse, { username: string; email: string }>({
         query: ({ username, email }) => ({
            url: `/users/check-availability/?username=${username}&email=${email}`,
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
