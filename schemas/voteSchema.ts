import z3 from "zod";

export const VoteActionEnum = z3.enum(["added", "changed", "removed"]);
export const VoteTypeEnum = z3.enum(["upvote", "downvote"]);

export const VotesSchema = z3.object({
   voted: z3.boolean(),
   isUpvote: z3.boolean().optional(),
   upvotes: z3.number().default(0),
   downvotes: z3.number().default(0),
   score: z3.number().default(0),
});

export type Votes = z3.infer<typeof VotesSchema>;

export const CommentVoteResponseSchema = z3.object({
   commentId: z3.number(),
   action: VoteActionEnum,
   voteType: VoteTypeEnum,
   upvotes: z3.number(),
   downvotes: z3.number(),
   score: z3.number(),
});

export type CommentVoteResponse = z3.infer<typeof CommentVoteResponseSchema>;

export const PostVoteResponseSchema = z3.object({
   postId: z3.number(),
   action: VoteActionEnum,
   voteType: VoteTypeEnum,
   upvotes: z3.number(),
   downvotes: z3.number(),
   score: z3.number(),
});

export type PostVoteResponse = z3.infer<typeof PostVoteResponseSchema>;




