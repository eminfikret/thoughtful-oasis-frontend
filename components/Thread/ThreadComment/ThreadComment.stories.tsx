// import type { Meta, StoryObj } from "@storybook/react";
// import { Comment } from "./ThreadComment";
// import { VoteType } from "@/schemas/voteSchema";
// import React from "react";
//
// const meta: Meta<typeof Comment> = {
//    title: "Components/Thread/CommentItem",
//    component: Comment,
// };
// export default meta;
//
// const defaultArgs = {
//    currentComment: {
//       id: 1,
//       author: "janedoe",
//       parentId: null,
//       date: new Date("2025-05-05T12:00:00Z"),
//       commentText: "This is a sample comment for demonstration purposes.",
//       upvotes: 3,
//       downvotes: 1,
//       vote: undefined as VoteType | undefined,
//    },
//    allComments: [],
//    depth: 0,
//    isProfileScreen: false,
// };
//
// function createCommentStory(args: typeof defaultArgs): StoryObj<typeof Comment> {
//    return {
//       args,
//       render: (storyArgs) => {
//          function Wrapper() {
//             const [vote, setVote] = React.useState<VoteType | undefined>(storyArgs.currentComment.vote);
//             const [upvotes, setUpvotes] = React.useState(storyArgs.currentComment.upvotes);
//             const [downvotes, setDownvotes] = React.useState(storyArgs.currentComment.downvotes);
//
//             return (
//                <Comment
//                   {...storyArgs}
//                   currentComment={{
//                      ...storyArgs.currentComment,
//                      vote,
//                      upvotes,
//                      downvotes,
//                   }}
//                   onAdditionalButtonClick={() => alert("Additional button clicked!")}
//                   onAuthorClick={() => alert(`Clicked on username: ${storyArgs.currentComment.author}`)}
//                   onUpvote={() => {
//                      if (vote === "upvote") {
//                         setVote(undefined);
//                         setUpvotes(upvotes - 1);
//                      } else {
//                         setVote("upvote");
//                         setUpvotes(upvotes + 1);
//                         if (vote === "downvote") {
//                            setDownvotes(downvotes - 1);
//                         }
//                      }
//                   }}
//                   onDownvote={() => {
//                      if (vote === "downvote") {
//                         setVote(undefined);
//                         setDownvotes(downvotes - 1);
//                      } else {
//                         setVote("downvote");
//                         setDownvotes(downvotes + 1);
//                         if (vote === "upvote") {
//                            setUpvotes(upvotes - 1);
//                         }
//                      }
//                   }}
//                   onReplyClick={() => alert("Reply clicked!")}
//                />
//             );
//          }
//          return <Wrapper />;
//       },
//    };
// }
//
// export const DefaultComment = createCommentStory(defaultArgs);
//
// export const LongTextComment = createCommentStory({
//    ...defaultArgs,
//    currentComment: {
//       ...defaultArgs.currentComment,
//       commentText:
//          "This is a sample comment for demonstration purposes. " +
//          "However, this time, the comment text is significantly longer to test how the component handles long text. " +
//          "It should wrap correctly and allow users to expand it if necessary. " +
//          "The goal is to ensure that the UI remains user-friendly even with lengthy comments.",
//    },
// });
//
// export const ProfileFeedComment = createCommentStory({
//    ...defaultArgs,
//    isProfileScreen: true,
// });export default {}
export default {};
