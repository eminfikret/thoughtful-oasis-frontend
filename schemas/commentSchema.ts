import z3 from "zod";
import {VotesSchema} from "@/schemas/voteSchema";
import {UserSchema} from "@/schemas/userSchema";
import {ClaimWithFactCheckSchema} from "@/schemas/claimSchema";

export type CommentId = number;

export const CommentSchema = z3.object({
   id: z3.number(),
   postId: z3.number(),
   content: z3.string(),
   author: UserSchema.pick({ id: true, username: true }),
   votes: VotesSchema,
   parentId: z3.number().nullable().optional(),
   replyCount: z3.number().default(0),
   claims: z3.array(ClaimWithFactCheckSchema).optional().default([]),
   createdAt: z3.coerce.date(),
   updatedAt: z3.coerce.date().optional(),
});

export const CreateCommentSchema = z3.object({
   postId: z3.number(),
   content: z3.string(),
});

export const ReplyToCommentSchema = z3.object({
   parentCommentId: z3.number(),
   content: z3.string(),
});

export const ProfileCommentsSchema = z3.object({
   count: z3.number(),
   next: z3.string().nullable().optional(),
   previous: z3.string().nullable().optional(),
   results: z3.array(CommentSchema),
});

export type CreateComment = z3.infer<typeof CreateCommentSchema>;

export type ReplyToComment = z3.infer<typeof ReplyToCommentSchema>;

export type Comment = z3.infer<typeof CommentSchema>;

export type ProfileComments = z3.infer<typeof ProfileCommentsSchema>;
