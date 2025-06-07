import z3 from "zod";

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
   action: z3.enum(["added", "changed", "removed"]),
   vote_type: z3.enum(["upvote", "downvote"]),
   upvotes: z3.number(),
   downvotes: z3.number(),
   score: z3.number(),
});




