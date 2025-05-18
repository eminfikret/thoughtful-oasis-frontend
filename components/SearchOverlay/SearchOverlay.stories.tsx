import type { Meta, StoryObj } from "@storybook/react";
import SearchOverlay from "./SearchOverlay";

const meta: Meta<typeof SearchOverlay> = {
   title: "Components/SearchOverlay",
   component: SearchOverlay,
};

export default meta;
type Story = StoryObj<typeof SearchOverlay>;

export const Default: Story = {
   // TODO: maybe not logical to test make this component a story? dunno yet
};
