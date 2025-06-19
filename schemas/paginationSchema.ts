import z from "zod";

export const PaginatedResponseSchema = <T extends z.ZodTypeAny>(schema: T) =>
   z.object({
      count: z.number(),
      next: z.string().nullable().optional().transform((val) => val ?? undefined),
      previous: z.string().nullable().optional().transform((val) => val ?? undefined),
      results: z.array(schema),
   });

export type PaginatedResponse<T> = {
    count: number;
    next?: string;
    previous?: string;
    results: T[];
};
