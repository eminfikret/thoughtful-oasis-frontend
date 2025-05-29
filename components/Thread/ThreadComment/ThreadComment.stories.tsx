import type { Meta, StoryObj } from "@storybook/react";
import { CommentItem } from "./ThreadComment";
import { VoteType } from "@/schemas/postSchema";
import React from "react";

const meta: Meta<typeof CommentItem> = {
  title: "Components/Thread/CommentItem",
  component: CommentItem,
};

export default meta;

const defaultCommentArgs = {
  username: "janedoe",
  date: "05/05/2025",
  commentText: "This is a sample comment for demonstration purposes.",
  agrees: 3,
  disagrees: 1,
  isProfileScreen: false,
  vote: undefined as VoteType | undefined,
};

function createCommentStory(args: typeof defaultCommentArgs): StoryObj<typeof CommentItem> {
  return {
    args,
    render: (storyArgs) => {
      const [vote, setVote] = React.useState<VoteType | undefined>(storyArgs.vote);
      const [agrees, setAgrees] = React.useState(storyArgs.agrees);
      const [disagrees, setDisagrees] = React.useState(storyArgs.disagrees);

      return (
         <CommentItem
            {...storyArgs}
            vote={vote}
            agrees={agrees}
            disagrees={disagrees}
            onAdditionalButtonClick={() => alert("Additional button clicked!")}
            onAgree={() => {
              if (vote === "agree") {
                setVote(undefined);
                setAgrees(agrees - 1);
              } else {
                setVote("agree");
                setAgrees(agrees + 1);
                if (vote === "disagree") {
                  setDisagrees(disagrees - 1);
                }
              }
            }}
            onDisagree={() => {
              if (vote === "disagree") {
                setVote(undefined);
                setDisagrees(disagrees - 1);
              } else {
                setVote("disagree");
                setDisagrees(disagrees + 1);
                if (vote === "agree") {
                  setAgrees(agrees - 1);
                }
              }
            }}
         />
      );
    },
  };
}

export const DefaultComment = createCommentStory(defaultCommentArgs);

export const LongTextComment = createCommentStory({
  ...defaultCommentArgs,
  commentText:
     "This is a sample comment for demonstration purposes. " +
     "However, this time, the comment text is significantly longer to test how the component handles long text. " +
     "It should wrap correctly and allow users to expand it if necessary. " +
     "The goal is to ensure that the UI remains user-friendly even with lengthy comments.",
});

export const ProfileFeedComment = createCommentStory({
  ...defaultCommentArgs,
  isProfileScreen: true,

});