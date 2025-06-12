import { HttpMethod } from "@/constants/http";
import { api } from "./api";
import { camelize } from "@/utility/camelize";
import { User } from "@/schemas/userSchema";

export const usersApi = api.injectEndpoints({
   endpoints: (builder) => ({
      getUsers: builder.query<User[], void>({
         query: () => ({
            url: "/users/",
            method: HttpMethod.GET
         }),
         transformResponse: (res) => camelize<User[]>(res),
      }),
      getUser: builder.query<User[], string>({
         query: (postId) => ({
            url: `/users/${postId}/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => camelize<User[]>(res),
      }),
   }),
});

export const {
   useGetUserQuery,
   useGetUsersQuery,
} = usersApi;
