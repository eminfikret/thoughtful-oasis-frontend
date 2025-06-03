import { camelize } from "@/utility/camelize";
import { User, UserSchema } from "@/schemas/userSchema";

const RAW_USER =
   {
      id: 1,
      username: "admin",
      email: "admin@example.com",
      first_name: "Admin",
      last_name: "User",
      is_active: true,
      date_joined: "2024-01-01T00:00:00Z",
      profile: {
         bio: "Exploring science through questions.",
         profile_picture: "https://placekitten.com/200/200",
         website: "https://curiousminds.org",
         reputation: 1200,
         created_at: "2024-01-01T00:00:00Z",
         updated_at: "2025-06-01T00:00:00Z"
      }
   };

export const typedMockUser = UserSchema.parse(
   camelize<User>(RAW_USER)
);
