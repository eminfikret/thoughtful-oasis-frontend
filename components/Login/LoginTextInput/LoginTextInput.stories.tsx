import type {Meta, StoryObj} from "@storybook/react";
import LoginTextInput from "./LoginTextInput";

const meta: Meta<typeof LoginTextInput> = {
   title: "Components/Login/LoginTextInput",
   component: LoginTextInput,
};

export default meta;

type Story = StoryObj<typeof LoginTextInput>;

export const Default: Story = {};

export const DefaultWithLabel: Story = {
   args: {
      label: "Text input"
   }
};