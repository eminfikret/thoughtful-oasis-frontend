import z3 from "zod";

import { UserSchema } from "@/schemas/userSchema";

export type ChannelId = number;

export const ChannelSchema = z3.object({
   id: z3.number().brand<ChannelId>(),
   name: z3.string(),
   description: z3.string(),
   slug: z3.string(),
   owner: UserSchema.pick({ id: true, username: true }),
   numbOfSubscribers: z3.number().optional().default(0),
   createdAt: z3.coerce.date(),
   updatedAt: z3.coerce.date(),
});

export type Channel = z3.infer<typeof ChannelSchema>;
