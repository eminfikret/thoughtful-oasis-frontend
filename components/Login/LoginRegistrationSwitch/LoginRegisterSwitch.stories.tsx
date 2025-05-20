import type {Meta, StoryObj} from "@storybook/react";
import LoginRegisterSwitch from "@/components/Login/LoginRegistrationSwitch/LoginRegisterSwitch";

const meta: Meta<typeof LoginRegisterSwitch> = {
   title: "Components/Login/LoginRegisterSwitch",
   component: LoginRegisterSwitch,
};

export default meta;

type Story = StoryObj<typeof LoginRegisterSwitch>;

export const Default: Story = {};