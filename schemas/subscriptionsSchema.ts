import z from "zod";
import { UserSchema } from "./userSchema";

export const SubscriptionsSchema = z.object({
   id: z.number(),
   subscriber: UserSchema.pick({
      id: true,
      username: true,
   }),
   subscribedAt: z.coerce.date(),
});

export type Subscriptions = z.infer<typeof SubscriptionsSchema>;
