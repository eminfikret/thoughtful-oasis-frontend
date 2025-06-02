import z3 from "zod";

export const VoteSchema = z3.enum(
   ["upvote", "downvote"]
);

export type VoteType = z3.infer<typeof VoteSchema>;
