import type { Meta, StoryObj } from "@storybook/react";
import { CommentInputBar } from "./CommentInputBar";

const meta: Meta<typeof CommentInputBar> = {
   title: "Components/CommentInput/Bar",
   component: CommentInputBar,
};

export default meta;
type Story = StoryObj<typeof CommentInputBar>;

export const Default: Story = {
   args: {
      onPress: () => { },
   },
};
