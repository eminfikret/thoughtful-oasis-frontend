import z3 from "zod";

import {VotesSchema} from "@/schemas/voteSchema";
import {UserSchema} from "@/schemas/userSchema";
import {ChannelSchema} from "@/schemas/channelSchema";
import {ClaimWithFactCheckSchema} from "@/schemas/claimSchema";

export type PostId = number;


export const PostResponseSchema = z3.object({
   id: z3.number().brand<PostId>(),
   title: z3.string(),
   content: z3.string(),
   channel: ChannelSchema.pick({id: true, name: true}),
   author: UserSchema.pick({id: true, username: true}),
   votes: VotesSchema,
   commentCount: z3.number().default(0),
   claims: z3.array(ClaimWithFactCheckSchema).optional().default([]),
   createdAt: z3.coerce.date(),
   updatedAt: z3.coerce.date(),
});

export const createPostSchema = z3.object({
   title: z3.string(),
   content: z3.string(),
   channelId: z3.number(),
});


export type Post = z3.infer<typeof PostResponseSchema>;

export const PostShortSchema = PostResponseSchema.pick({
   id: true,
   title: true,
   author: true,
   channel: true
});

export type PostShort = z3.infer<typeof PostShortSchema>;