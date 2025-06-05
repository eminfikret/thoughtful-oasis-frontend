import { camelize } from "@/utility/camelize";
import { User, UserSchema } from "@/schemas/userSchema";

const RAW_USERS = [{
   id: 1,
   username: "jakepark",
   email: "jpark@example.com",
   first_name: "Jake",
   last_name: "Park",
   is_active: true,
   date_joined: "2024-01-01T00:00:00Z",
   profile: {
      bio: "Exploring science through questions.",
      profile_picture: "https://i.pravatar.cc/300",
      website: "https://curiousminds.org",
      reputation: 1000,
      created_at: "2024-01-01T00:00:00Z",
      updated_at: "2025-01-01T00:00:00Z"
   }
}, {
   id: 2,
   username: "fengMing",
   email: "drming@example.com",
   first_name: "Feng",
   last_name: "Ming",
   is_active: true,
   date_joined: "2024-01-01T00:00:00Z",
   profile: {
      bio: "Exploring science through questions.",
      profile_picture: "https://i.pravatar.cc/300",
      website: "https://curiousminds.org",
      reputation: 1200,
      created_at: "2024-01-01T00:00:00Z",
      updated_at: "2025-01-01T00:00:00Z"
   }
}, {
   id: 3,
   username: "kingg",
   email: "d.king@example.com",
   first_name: "David",
   last_name: "King",
   is_active: true,
   date_joined: "2024-01-01T00:00:00Z",
   profile: {
      bio: "Exploring science through questions.",
      profile_picture: "https://i.pravatar.cc/300",
      website: "https://curiousminds.org",
      reputation: 1400,
      created_at: "2024-01-01T00:00:00Z",
      updated_at: "2025-01-01T00:00:00Z"
   }
}
];

export const typedMockUsers = RAW_USERS.map(user =>
   UserSchema.parse(camelize<User>(user))
);