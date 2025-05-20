import type {Meta, StoryObj} from "@storybook/react";
import LoginLogo from "@/components/Login/LoginLogo/LoginLogo";

const meta: Meta<typeof LoginLogo> = {
   title: "Components/Login/LoginLogo",
   component: LoginLogo,
};

export default meta;

type Story = StoryObj<typeof LoginLogo>;

export const Default: Story = {};