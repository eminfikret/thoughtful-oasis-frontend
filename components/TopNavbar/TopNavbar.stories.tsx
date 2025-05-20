import type { Meta, StoryObj } from "@storybook/react";
import { TopNavbar } from "./TopNavbar";

const meta: Meta<typeof TopNavbar> = {
   title: "Components/TopNavbar",
   component: TopNavbar,
};

export default meta;
type Story = StoryObj<typeof TopNavbar>;

const Default: Story = {
   decorators: [
      (Story) => (
         <div style={{
            display: "flex",
            flex: "1 1 0%",
            width: "600px",
         }}>
            <Story />
         </div>
      ),
   ]
};

export const HomeFeedScreen: Story = {
   ...Default,
   args: {
      topLeftItem: "logo",
      showSearchIcon: true,
      showCreatePostIcon: true,
      profilePictureUrl: "https://i.pravatar.cc/300"

   },
};

export const CreatePostScreen: Story = {
   ...Default,
   args: {
      topLeftItem: "cross",
      showSearchIcon: true,
      showCreatePostIcon: false,
      profilePictureUrl: "https://i.pravatar.cc/300"

   },
};

export const PostOverviewScreen: Story = {
   ...Default,
   args: {
      topLeftItem: "back",
      showSearchIcon: true,
      showCreatePostIcon: false,
      profilePictureUrl: "https://i.pravatar.cc/300"
   },
};

export const NoAvatar: Story = {
   ...Default,
   args: {
      topLeftItem: "back",
      showSearchIcon: true,
      showCreatePostIcon: false,
   },
};