import z3 from "zod";

export type UserId = number;

export const ProfileSchema = z3.object({
   bio: z3.string().nullable().optional().transform((val) => val ?? undefined),
   profilePicture: z3.string().nullable().optional().transform((val) => val ?? undefined),
   website: z3.string().nullable().optional().transform((val) => val ?? undefined),
   reputation: z3.number().default(0),
   createdAt: z3.coerce.date(),
   updatedAt: z3.coerce.date(),
});

export const UserSchema = z3.object({
   id: z3.number().brand<UserId>(),
   username: z3.string(),
   email: z3.string(),
   firstName: z3.string().optional().transform((val) => val ?? undefined),
   lastName: z3.string().optional().transform((val) => val ?? undefined),
   profile: ProfileSchema,
   dateJoined: z3.coerce.date(),
   isActive: z3.boolean(),
});

export type User = z3.infer<typeof UserSchema>;

export const UserShortSchema = UserSchema.pick({
   id: true,
   username: true,
   firstName: true,
   lastName: true
});

export type UserShort = z3.infer<typeof UserShortSchema>;