import { HttpMethod } from "@/constants/http";
import { api } from "./api";
import { camelize } from "@/utility/camelize";
import { User, UserId, UserSchema } from "@/schemas/userSchema";
import { ListPayload } from "@/utility/listPlayload";

type UsersQueryParams = {
   limit?: number,
   offset?: number,
   search?: string
}

export const usersApi = api.injectEndpoints({
   overrideExisting: true,
   endpoints: (builder) => ({
      getUsers: builder.query<ListPayload<User>, UsersQueryParams>({
         query: (args) => {
            const { limit, offset, search } = args;
            let fullUrl = "/users/?";
            if (limit) fullUrl = `${fullUrl}&limit=${limit}`;
            if (offset) fullUrl = `${fullUrl}&offset=${offset}`;
            if (search) fullUrl = `${fullUrl}&search=${search}`;
            return {
               url: fullUrl,
               method: HttpMethod.GET
            };
         },
         transformResponse: (res) => camelize<ListPayload<User>>(res),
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
