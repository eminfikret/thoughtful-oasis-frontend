import type { Meta, StoryObj } from "@storybook/react";
import { CommentInputOverlay } from "./CommentInputOverlay";
import { useState } from "react";

const meta: Meta<typeof CommentInputOverlay> = {
   title: "Components/CommentInput/Overlay",
   component: CommentInputOverlay,
};

export default meta;
type Story = StoryObj<typeof CommentInputOverlay>;

const OverlayMock = () => {
   const [value, setValue] = useState("");

   return <CommentInputOverlay
      onChange={(text) => {setValue(text);}}
      onDismiss={() => { }}
      onSubmit={() => { }}
      visible={true}
      value={value}
   />;
};

export const Default: Story = {
   render: () => <OverlayMock />,
};
