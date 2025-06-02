import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "@/components/User/Avatar/Avatar";

const meta: Meta<typeof Avatar> = {
   title: "Components/User/Avatar",
   component: Avatar,
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Small: Story = {
   args: {
      size: "sm",
   },
};

export const Medium: Story = {
   args: {
      size: "md",
   },
};

export const Large: Story = {
   args: {
      size: "lg",
   },
};

export const WithImage: Story = {
   args: {
      size: "lg",
      uri: { uri: "https://i.pravatar.cc/300" },
   },
};
