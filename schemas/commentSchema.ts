import z3 from "zod";
import {voteSchema} from "@/schemas/postSchema";

export type CommentId = number;

export const commentSchema = z3.object({
   id: z3.number().brand<CommentId>(),
   parentId: z3.number().nullable().optional(),
   commentText: z3.string(),
   author: z3.string(),
   upvotes: z3.number().default(0),
   downvotes: z3.number().default(0),
   vote: voteSchema.nullable().optional().transform((val) => val ?? undefined),
   date: z3.coerce.date(),
});
export type Comment = z3.infer<typeof commentSchema>;
