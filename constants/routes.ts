import { PostId } from "@/schemas/postSchema";
import { UserId } from "@/schemas/userSchema";
import { ChannelId } from "@/schemas/channelSchema";

export const AppRoute = {
   Register: "/register",
   Login: "/login",
   Home: "/home-feed",
   User: (id: UserId) => ({ pathname: "/user/[id]" as const, params: { id } }),
   Post: (id: PostId) => ({ pathname: "/post/[id]" as const, params: { id } }),
   CreatePost: "/post/create",
   EditPost: (id: PostId) => ({ pathname: "/post/edit/[id]" as const, params: { id } }),
   Channel: (id: ChannelId) => ({ pathname: "/channel/[id]" as const, params: { id } }),
   CreateChannel: "/channel/create",
   EditChannel: (id: ChannelId) => ({ pathname: "/channel/edit/[id]" as const, params: { id } }),
} as const;
