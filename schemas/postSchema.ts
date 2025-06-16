import z3 from "zod";

import { VotesSchema } from "@/schemas/voteSchema";
import { UserSchema } from "@/schemas/userSchema";
import { ChannelSchema } from "@/schemas/channelSchema";
import { ClaimWithFactCheckSchema } from "@/schemas/claimSchema";

export type PostId = number;

export const PostResponseSchema = z3.object({
   id: z3.number(),
   title: z3.string({
      required_error: "Please enter a title.",
   })
      .min(1, { message: "Title cannot be empty." })
      .max(100, { message: "Title cannot exceed 100 characters." }),
   content: z3.string({
      required_error: "Please enter some content.",
   })
      .min(1, { message: "Content cannot be empty." })
      .max(2000, { message: "Content cannot exceed 2000 characters." }),
   claimsXml: z3.string({
      required_error: "Missing XML payload",
   }),
   channel: ChannelSchema.pick({ id: true, name: true }),
   author: UserSchema.pick({ id: true, username: true }),
   votes: VotesSchema,
   commentCount: z3.number().default(0),
   claims: z3.array(ClaimWithFactCheckSchema).optional().default([]),
   createdAt: z3.coerce.date(),
   updatedAt: z3.coerce.date(),
});
export type Post = z3.infer<typeof PostResponseSchema>;

export const CreatePostResponseSchema = PostResponseSchema.omit({ claimsXml: true });
export type NoXmlPostResponse = z3.infer<typeof CreatePostResponseSchema>;

export const ProfilePostsSchema = z3.object({
   count: z3.number(),
   next: z3.string().nullable().optional(),
   previous: z3.string().nullable().optional(),
   results: z3.array(PostResponseSchema),
});

export type ProfilePosts = z3.infer<typeof ProfilePostsSchema>;

export const CreatePostSchema = PostResponseSchema
   .pick({ title: true, content: true })
   .extend({
      channelId: z3.number({
         required_error: "Please select a channel.",
      }),
   });
export type CreatePost = z3.infer<typeof CreatePostSchema>;

export const UpdatePostSchema = PostResponseSchema
   .pick({ title: true, content: true })
   .partial();
export type UpdatePost = z3.infer<typeof UpdatePostSchema>;