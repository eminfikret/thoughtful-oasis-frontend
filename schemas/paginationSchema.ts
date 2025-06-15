import z from "zod";

export const PaginatedResponseSchema = <T extends z.ZodTypeAny>(schema: T) =>
   z.object({
      count: z.number(),
      next: z.string().optional(),
      previous: z.string().optional(),
      results: z.array(schema),
   });

export type PaginatedResponse<T> = {
    count: number;
    next?: string;
    previous?: string;
    results: T[];
};
