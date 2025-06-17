import {HttpMethod} from "@/constants/http";
import {api} from "@/redux/api/api";
import {camelize} from "@/utility/camelize";
import {User, UserId, UserSchema} from "@/schemas/userSchema";
import {Tags} from "@/redux/constants/tags";
import {PaginatedResponse, PaginatedResponseSchema} from "@/schemas/paginationSchema";

type UsersQueryParams = {
   limit?: number,
   offset?: number,
   search?: string
}

export const usersApi = api.injectEndpoints({
   overrideExisting: true,
   endpoints: (builder) => ({
      getUsers: builder.query<PaginatedResponse<User>, UsersQueryParams>({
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
         transformResponse: (res) => {
            const camelized = camelize<PaginatedResponse<User>>(res);
            return PaginatedResponseSchema(UserSchema).parse(camelized);
         },
         providesTags: [Tags.Users],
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
         providesTags: [Tags.User],
      }),
   }),
});

export const {
   useGetUserQuery,
   useGetUsersQuery,
} = usersApi;
