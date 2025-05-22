import z3 from "zod";

export type UserId = number & { readonly __brand: unique symbol };

export const profileSchema = z3.object({
   bio: z3.string().nullable().optional().transform((val) => val ?? undefined),
   profilePicture: z3.string().nullable().optional().transform((val) => val ?? undefined),
   website: z3.string().nullable().optional().transform((val) => val ?? undefined),
   reputation: z3.number().default(0),
   createdAt: z3.coerce.date(),
   updatedAt: z3.coerce.date(),
});
export type Profile = z3.infer<typeof profileSchema>;

export const userSchema = z3.object({
   id: z3.number().brand<UserId>(),
   username: z3.string(),
   email: z3.string(),
   firstName: z3.string().optional().transform((val) => val ?? undefined),
   lastName: z3.string().optional().transform((val) => val ?? undefined),
   profile: profileSchema,
   dateJoined: z3.coerce.date(),
   isActive: z3.boolean(),
});
export type User = z3.infer<typeof userSchema>;