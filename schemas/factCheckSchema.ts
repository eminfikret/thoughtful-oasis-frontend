import z3 from "zod";

export const FactStatusSchema = z3.enum(
   ["supported", "contradicted", "not_found"]
);
export type FactStatus = z3.infer<typeof FactStatusSchema>;

export type FactSourceId = number;

export const FactSourceSchema = z3.object({
   id: z3.number(),
   url: z3.string().url(),
   title: z3.string(),
});
export type FactCheckSource = z3.infer<typeof FactSourceSchema>;

export type FactCheckId = number;

export const FactCheckSchema = z3.object({
   id: z3.number(),
   verdict: FactStatusSchema,
   summary: z3.string(),
   sources: z3.array(FactSourceSchema).default([]),
   createdAt: z3.coerce.date(),
});
