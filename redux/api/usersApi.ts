import { HttpMethod } from "@/constants/http";
import { api } from "./api";
import { camelize } from "@/utility/camelize";
import {User, UserId, UserSchema} from "@/schemas/userSchema";

export const usersApi = api.injectEndpoints({
   overrideExisting: true,
   endpoints: (builder) => ({
      getUsers: builder.query<User[], void>({
         query: () => ({
            url: "/posts/",
            method: HttpMethod.GET
         }),
         transformResponse: (res) => camelize<User[]>(res),
      }),
      getUser: builder.query<User, UserId>({
         query: (postId) => ({
            url: `/users/${postId}/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => {
            const camelized = camelize<User>(res);
            return UserSchema.parse(camelized);
         },
      }),
   }),
});

export const {
   useGetUserQuery,
   useGetUsersQuery,
} = usersApi;
