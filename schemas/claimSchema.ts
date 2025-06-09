import z3 from "zod";

import {FactCheckSchema} from "@/schemas/factCheckSchema";

export const SourceTypeSchema = z3.enum(["post", "comment"]);


export const ClaimSchema = z3.object({
   id: z3.number(),
   extractedClaim: z3.string(),
   claimIndex: z3.number(),
   createdAt: z3.coerce.date().optional(),
   sourceType: SourceTypeSchema,
});

export const ClaimWithFactCheckSchema = z3.object({
   claim: ClaimSchema,
   factCheck: FactCheckSchema,
});
export type ClaimWithFactCheck = z3.infer<typeof ClaimWithFactCheckSchema>;

export const ArrayOfClaimWithFactCheckSchema = z3.array(
   ClaimWithFactCheckSchema);

export type ArrayOfClaimWithFactCheck = z3.infer<typeof ArrayOfClaimWithFactCheckSchema>;

export const ClaimWithAnalyzedFactCheckSchema = z3.object({
   claim: ClaimSchema.pick({id: true, extractedClaim: true, claimIndex: true}),
   factCheck: FactCheckSchema.pick({id: true, verdict: true, summary: true, sources: true}),
});

export const ArrayOfClaimWithAnalyzedFactCheckSchema = z3.array(
   ClaimWithAnalyzedFactCheckSchema
);

export type ArrayOfClaimWithAnalyzedFactCheck = z3.infer<typeof ArrayOfClaimWithAnalyzedFactCheckSchema>;

export const AnalyseClaimSchema = z3.object({
   text: z3.string(),
});

export type AnalyseClaim = z3.infer<typeof AnalyseClaimSchema>;

export const AnalyseClaimResponseSchema = z3.object({
   message: z3.string(),
   claimsCount: z3.number(),
   results: z3.array(ClaimWithAnalyzedFactCheckSchema),
});


export type AnalyseClaimResponse = z3.infer<typeof AnalyseClaimResponseSchema>;