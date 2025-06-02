import {View} from "react-native";

import type { Meta, StoryObj } from "@storybook/react";
import { action } from "@storybook/addon-actions";

import tw from "@/utility/tw";

import { ProfileHeader } from "@/components/User/Profile/ProfileHeader";

const meta: Meta<typeof ProfileHeader> = {
   title: "Components/User/Profile/ProfileHeader",
   component: ProfileHeader,
   decorators: [
      (Story) => (
         <View style={tw`w-96`}>
            <Story />
         </View>
      )
   ],
   args: {
      onEditPress: action("onEditPress"),
   },
};

export default meta;
type Story = StoryObj<typeof ProfileHeader>;

export const Default: Story = {
   args: {
      name: "John Doe",
      username: "@johndoe",
      bio: "Researcher at Hogeschool Saxion",
      avatarUri: "https://i.pravatar.cc/150",
   },
};

export const NoBio: Story = {
   args: {
      ...Default.args,
      name: "Jane Smith",
      username: "@janesmith",
      avatarUri: "https://i.pravatar.cc/200",
      bio: undefined,
   },
};

export const NoAvatar: Story = {
   args: {
      ...Default.args,
      name: "Ghost User",
      username: "@ghost",
      bio: "Incognito mode enabled.",
      avatarUri: undefined,
   },
};

export const NoEditButton: Story = {
   args: {
      ...Default.args,
      name: "Readonly User",
      username: "@readonly",
      bio: "Viewing only.",
      avatarUri: "https://i.pravatar.cc/300",
      showEditButton: false,
   },
};
