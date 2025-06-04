import z3 from "zod";

import { VoteSchema } from "@/schemas/voteSchema";
import { UserSchema } from "@/schemas/userSchema";
import { ChannelSchema } from "@/schemas/channelSchema";
import { ClaimWithFactCheckSchema } from "@/schemas/claimSchema";

export type PostId = number;

export const PostVotesSchema = z3.object({
   upvotes: z3.number().default(0),
   downvotes: z3.number().default(0),
   score: z3.number().default(0),
});

export const PostSchema = z3.object({
   id: z3.number().brand<PostId>(),
   title: z3.string(),
   content: z3.string(),
   channel: ChannelSchema.pick({ id: true, name: true }),
   author: UserSchema.pick({ id: true, username: true }),
   votes: PostVotesSchema,
   userVote: VoteSchema.nullable().optional().transform(
      (val) => {
         return val ?? undefined;
      }
   ),
   claims: z3.array(ClaimWithFactCheckSchema).optional().default([]),
   createdAt: z3.coerce.date(),
   updatedAt: z3.coerce.date(),
});
export type Post = z3.infer<typeof PostSchema>;

export const PostShortSchema = PostSchema.pick({
   id: true,
   title: true,
   author: true,
   channel: true
});
export type PostShort = z3.infer<typeof PostShortSchema>;