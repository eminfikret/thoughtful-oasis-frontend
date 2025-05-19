import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { View, Text } from "react-native";
import { Button } from "./Button";
import EditIcon from "@/assets/icons/EditIcon";
import tw from "@/utility/tw";

const meta: Meta<typeof Button> = {
   title: "Components/Button",
   component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const LogIn: Story = {
   args: {
      children: (
        <Text style={tw`text-xl text-primary-100 font-vegur-bold`}>Log In</Text>
      ),
      style: tw`w-82 h-10`,
      variant: "primary",
   },
};

export const NextBig: Story = {
  args: {
    children: (
      <Text style={tw`text-xl text-primary-100 font-vegur-bold`}>Next</Text>
    ),
    style: tw`w-82 h-14`,
    variant: "primary",
  },
};

export const NextSmall: Story = {
  args: {
    children: (
      <Text style={tw`text-xl text-primary-100 font-vegur-bold`}>Next</Text>
    ),
    style: tw`w-28 h-12`,
    variant: "primary",
  },
};

export const Back: Story = {
  args: {
    children: (
      <Text style={tw`text-xl text-primary-100 font-vegur-bold`}>Back</Text>
    ),
    style: tw`w-28 h-12`,
    variant: "primary",
  },
};

export const Register: Story = {
  args: {
    children: (
      <Text style={tw`text-xl text-primary-100 font-vegur-bold`}>Register</Text>
    ),
    style: tw`w-28 h-12`,
    variant: "primary",
  },
};

export const Edit: Story = {
   args: {
      children: (
         <>
            <Text style={tw`text-sm text-primary-100`}>Edit</Text>
            <EditIcon style={tw`w-4 h-4`} fill={tw.color("text-primary-100")} />
         </>
      ),
      variant: "secondary",
      size: "small",
      style: tw`w-20 h-9`
   },
};

export const NewPost: Story = {
   args: {
      children: (
         <Text style={tw`text-lg font-normal text-primary-100`}>New Post</Text>
      ),
      variant: "secondary",
      size: "medium",
   },
};

const DualButtonComponent = () => {
   const [selected, setSelected] = React.useState<"posts" | "comments">("posts");

   return (
      <View style={tw`flex-row bg-primary-200 rounded-full`}>
         <Button
            variant="secondary"
            size="medium"
            onPress={() => setSelected("posts")}
            style={tw.style(
               "rounded-r-none rounded-l-full",
               selected === "posts" ? "bg-primary-300" : "bg-primary-200"
            )}
         >
            <Text style={tw`text-secondary-300 font-medium`}>Posts</Text>
         </Button>
         <Button
            variant="secondary"
            size="medium"
            onPress={() => setSelected("comments")}
            style={tw.style(
               "rounded-l-none rounded-r-full",
               selected === "comments" ? "bg-primary-300" : "bg-primary-200"
            )}
         >
            <Text style={tw`text-secondary-300 font-medium`}>Comments</Text>
         </Button>
      </View>
   );
};

export const DualButton: Story = {
   render: () => <DualButtonComponent />,
};

