import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { View, Text } from "react-native";
import { Button } from "./Button";
import EditIcon from "@/assets/icons/EditIcon";
import tw from "@/utility/tw";
import ReplyIcon from "@/assets/icons/ReplyIcon";

const meta: Meta<typeof Button> = {
   title: "Components/Button",
   component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const LogInOrNext: Story = {
   args: {
      children: (
         <Text style={tw`text-xl text-primary-100 font-vegur-bold`}>Log In</Text>
      ),
      style: tw`w-82 h-14`,
      variant: "primary",
   },
};


export const NextOrBackOrRegister: Story = {
   args: {
      children: (
         <Text style={tw`text-xl text-primary-100 font-vegur-bold`}>Next</Text>
      ),
      style: tw`w-28 h-12`,
      variant: "primary",
   },
};

export const Edit: Story = {
   args: {
      children: (
         <>
            <Text style={tw`font-vegur text-lg text-primary-100`}>Edit</Text>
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
         <Text style={tw`font-vegur-medium text-lg text-primary-100`}>New Post</Text>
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
            size="small"
            onPress={() => setSelected("posts")}
            style={tw.style(
               "rounded-r-none rounded-l-full",
               selected === "posts" ? "bg-primary-300" : "bg-primary-200"
            )}
         >
            <Text style={tw`font-vegur-medium text-lg text-secondary-300`}>Posts</Text>
         </Button>
         <Button
            variant="secondary"
            size="small"
            onPress={() => setSelected("comments")}
            style={tw.style(
               "rounded-l-none rounded-r-full",
               selected === "comments" ? "bg-primary-300" : "bg-primary-200"
            )}
         >
            <Text style={tw`font-vegur-medium text-lg text-secondary-300`}>Comments</Text>
         </Button>
      </View>
   );
};

export const DualButton: Story = {
   render: () => <DualButtonComponent />,
};

export const Reply: Story = {
   args: {
      children: (
         <>
            <View style={tw`flex-row items-center space-x-4`}>
               <Text style={tw`font-vegur-bold text-lg text-secondary-200`}>Reply</Text>
               <ReplyIcon style= {tw`ml-2`} fill={tw.color("text-secondary-200")} />
            </View>
         </>
      ),
      variant: "secondary",
      size: "medium",
      style: tw`w-20 h-9 bg-transparent`
   },
};

