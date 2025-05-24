
import type { Meta, StoryObj } from "@storybook/react";
import App from "./ThreadComment";

const meta: Meta<typeof App> = {
   title: "Components/Thread/ThreadCommentSection",
   component: App,
};

export default meta;
type Story = StoryObj<typeof App>;

export const Default: Story = {};