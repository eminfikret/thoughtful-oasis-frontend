import z3 from "zod";

import { UserSchema } from "@/schemas/userSchema";

export type ChannelId = number;

export const ChannelSchema = z3.object({
   id: z3.number(),
   name: z3
      .string({ required_error: "Please enter a name." })
      .min(1, "Channel name cannot be empty.")
      .max(100, "Channel name is too long."),
   description: z3
      .string({ required_error: "Please enter a description." })
      .min(1, "Channel description cannot be empty.")
      .max(500, "Channel description is too long."),
   slug: z3.string(),
   owner: UserSchema.pick({ id: true, username: true, email: true }),
   numbOfSubscribers: z3.number().optional().default(0),
   createdAt: z3.coerce.date(),
   updatedAt: z3.coerce.date(),
});
export type Channel = z3.infer<typeof ChannelSchema>;

export const CreateChannelSchema = ChannelSchema
   .pick({ name: true, description: true });
export type CreateChannel = z3.infer<typeof CreateChannelSchema>;

export const UpdateChannelSchema = CreateChannelSchema
   .partial();
export type UpdateChannel = z3.infer<typeof UpdateChannelSchema>;

