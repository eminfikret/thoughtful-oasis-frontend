import { View } from "react-native";

import type { Meta, StoryObj } from "@storybook/react";
import { action } from "@storybook/addon-actions";

import tw from "@/utility/tw";
import { FactStatusSchema } from "@/schemas/factCheckSchema";

import { PostCardStatus } from "@/components/Post/Card/Status/PostCardStatus";

const meta: Meta<typeof PostCardStatus> = {
   title: "Components/Post/Card/Status/PostCardStatus",
   component: PostCardStatus,
   decorators: [
      (Story) => (
         <View style={tw`w-96`}>
            <Story />
         </View>
      ),
   ],
   args: {
      onView: action("onView"),
   },
};

export default meta;
type Story = StoryObj<typeof PostCardStatus>;

export const Supported: Story = {
   args: {
      status: FactStatusSchema.enum.supported,
   },
};

export const Contradicted: Story = {
   args: {
      status: FactStatusSchema.enum.contradicted,
   },
};

export const NotFound: Story = {
   args: {
      status: FactStatusSchema.enum.not_found,
   },
};
