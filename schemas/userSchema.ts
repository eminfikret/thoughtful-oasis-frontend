import { z } from "zod";

export type UserId = number & { readonly __brand: unique symbol };

export const profileSchema = z.object({
   bio: z.string().nullable().optional().transform((val) => val ?? undefined),
   profilePicture: z.string().nullable().optional().transform((val) => val ?? undefined),
   website: z.string().nullable().optional().transform((val) => val ?? undefined),
   reputation: z.number().default(0),
   createdAt: z.coerce.date(),
   updatedAt: z.coerce.date(),
});
export type Profile = z.infer<typeof profileSchema>;

export const userSchema = z.object({
   id: z.number().brand<UserId>(),
   username: z.string(),
   email: z.string(),
   firstName: z.string().optional().transform((val) => val ?? undefined),
   lastName: z.string().optional().transform((val) => val ?? undefined),
   profile: profileSchema,
   dateJoined: z.coerce.date(),
   isActive: z.boolean(),
});
export type User = z.infer<typeof userSchema>;