import z3 from "zod";

export type PostId = number & { readonly __brand: unique symbol };

export const postStatusSchema = z3.enum(
   ["supported", "contradicted", "not_found"]
);
export type PostStatus = z3.infer<typeof postStatusSchema>;

export const voteSchema = z3.enum(
   ["agree", "disagree"]
);
export type VoteType = z3.infer<typeof voteSchema>;

export const postSchema = z3.object({
   id: z3.number().brand<PostId>(),
   status: postStatusSchema,
   content: z3.string(),
   author: z3.string(),
   topic: z3.string(),
   agrees: z3.number().default(0),
   disagrees: z3.number().default(0),
   vote: voteSchema.nullable().optional().transform((val) => val ?? undefined),
   date: z3.coerce.date(),
});
export type Post = z3.infer<typeof postSchema>;
