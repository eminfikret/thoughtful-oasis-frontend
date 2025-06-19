export const Tags = {
   User: "User",
   Users: "Users",
   UserPosts: "UserPosts",
   UserComments: "UserComments",

   Channel: "Channel",
   Channels: "Channels",
   ChannelPosts: "ChannelPosts",
   ChannelSubscriptions: "ChannelSubscriptions",

   Post: "Post",
   Posts: "Posts",
   PostsHome: "PostsHome",
   PostComments: "PostComments",

   Comment: "Comment",
   Comments: "Comments",
   CommentReplies: "CommentReplies",
} as const;

export type TagType = (typeof Tags)[keyof typeof Tags];