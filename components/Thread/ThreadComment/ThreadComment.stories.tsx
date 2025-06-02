import type { Meta, StoryObj } from "@storybook/react";
import { Comment } from "./ThreadComment";
import { VoteType } from "@/schemas/postSchema";
import React from "react";

const meta: Meta<typeof Comment> = {
   title: "Components/Thread/CommentItem",
   component: Comment,
};

export default meta;

const defaultCommentArgs = {
   username: "janedoe",
   parent: null,
   date: new Date("2025-05-05T12:00:00Z"),
   commentText: "This is a sample comment for demonstration purposes.",
   upvotes: 3,
   downvotes: 1,
   isProfileScreen: false,
   vote: undefined as VoteType | undefined,
};

function createCommentStory(args: typeof defaultCommentArgs): StoryObj<typeof Comment> {
   return {
      args,
      render: (storyArgs) => {
         const [vote, setVote] = React.useState<VoteType | undefined>(storyArgs.vote);
         const [upvotes, setUpvotes] = React.useState(storyArgs.upvotes);
         const [downvotes, setDownvotes] = React.useState(storyArgs.downvotes);

         return (
            <Comment
               {...storyArgs}
               vote={vote}
               upvotes={upvotes}
               downvotes={downvotes}
               onAdditionalButtonClick={() => alert("Additional button clicked!")}
               onAuthorClick={() => alert(`Clicked on username: ${storyArgs.username}`)}
               onUpvote={() => {
                  if (vote === "agree") {
                     setVote(undefined);
                     setUpvotes(upvotes - 1);
                  } else {
                     setVote("agree");
                     setUpvotes(upvotes + 1);
                     if (vote === "disagree") {
                        setDownvotes(downvotes - 1);
                     }
                  }
               }}
               onDownvote={() => {
                  if (vote === "disagree") {
                     setVote(undefined);
                     setDownvotes(downvotes - 1);
                  } else {
                     setVote("disagree");
                     setDownvotes(downvotes + 1);
                     if (vote === "agree") {
                        setUpvotes(upvotes - 1);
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