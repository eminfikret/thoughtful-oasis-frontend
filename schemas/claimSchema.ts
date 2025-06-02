import z3 from "zod";

import { FactCheckSchema } from "@/schemas/factCheckSchema";

export const SourceTypeSchema = z3.enum(["post", "comment"]);

export const ClaimSchema = z3.object({
   id: z3.number(),
   extractedClaim: z3.string(),
   sourceType: SourceTypeSchema,
   createdAt: z3.coerce.date(),
   claimIndex: z3.number(),
});

export const ClaimWithFactCheckSchema = z3.object({
   claim: ClaimSchema,
   factCheck: FactCheckSchema,
});