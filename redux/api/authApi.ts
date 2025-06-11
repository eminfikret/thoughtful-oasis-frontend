import { HttpMethod } from "@/constants/http";
import {camelize} from "@/utility/camelize";
import {decamelize} from "@/utility/decamelize";
import {
   AccessTokenResponse,
   AccessTokenResponseSchema,
   CheckAvailabilityRequest,
   CheckAvailabilityResponse,
   CheckAvailabilityResponseSchema,
   LoginRequest,
   LoginResponse,
   LoginResponseSchema,
   RefreshTokenRequest,
   RegisterRequest,
   RegisterResponse,
   RegisterResponseSchema
} from "@/schemas/authSchema";
import { api } from "./api";

export const authApi = api.injectEndpoints({
   overrideExisting: true,
   endpoints: (builder) => ({
      login: builder.mutation<LoginResponse, LoginRequest>({
         query: (body) => ({
            url: "/users/login/",
            method: HttpMethod.POST,
            body: decamelize<LoginRequest>(body),
         }),
         transformResponse: (res) => {
            const camelized = camelize<LoginResponse>(res);
            return LoginResponseSchema.parse(camelized);
         },
      }),
      register: builder.mutation<RegisterResponse, RegisterRequest> ({
         query: (body) => ({
            url: "/users/register/",
            method: HttpMethod.POST,
            body: decamelize<RegisterRequest>(body)
         }),
         transformResponse: (res) => {
            const camelized = camelize<RegisterResponse>(res);
            return RegisterResponseSchema.parse(camelized);
         },
      }),
      refreshToken: builder.mutation<AccessTokenResponse, RefreshTokenRequest> ({
         query: (body) => ({
            url: "/users/tokenRefresh/",
            method: HttpMethod.POST,
            body: decamelize<RefreshTokenRequest>(body),
         }),
         transformResponse: (res) => {
            const camelized = camelize<AccessTokenResponse>(res);
            return AccessTokenResponseSchema.parse(camelized);
         },
      }),
      checkAvailability: builder.query<CheckAvailabilityResponse, CheckAvailabilityRequest>({
         query: ({ username, email }) => ({
            url: `/users/check-availability/?username=${username}&email=${email}`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => {
            const camelized = camelize<CheckAvailabilityResponse>(res);
            return CheckAvailabilityResponseSchema.parse(camelized);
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
