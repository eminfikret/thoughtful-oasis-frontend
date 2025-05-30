
import type { Meta, StoryObj } from "@storybook/react";
import ThreadCommentSection from "./ThreadCommentSection";
import {Comment, CommentId, commentSchema} from "@/schemas/commentSchema";
import z3 from "zod";
import {useState} from "react";

const meta: Meta<typeof ThreadCommentSection> = {
   title: "Components/Thread/ThreadCommentSection",
   component: ThreadCommentSection,
};

const MOCK_COMMENTS = [
   {
      id: 1,
      author: "janedoe",
      date: new Date ("2025-05-05T12:00:00Z"),
      commentText: "This is a sample comment for demonstration purposes. " +
         "However, this time, the comment text is significantly longer to test how the component handles long text. " +
         "It should wrap correctly and allow users to expand it if necessary. " +
         "The goal is to ensure that the UI remains user-friendly even with lengthy comments.",
      upvotes: 1,
      downvotes: 0,
      vote: undefined,
   },
   {
      id: 2,
      author: "johndoe",
      date: new Date ("2025-05-05T12:00:00Z"),
      commentText: "This is a great point! I completely agree with your perspective.",
      upvotes: 5,
      downvotes: 0,
      vote: undefined,
   },
   {
      id: 3,
      author: "alice_smith",
      date: new Date ("2025-05-05T12:00:00Z"),
      commentText: "I have a different view on this. Perhaps consider X, Y, and Z?",
      upvotes: 2,
      downvotes: 1,
      vote: undefined,
   },
];
const typedMockComments: Comment[] = z3.array(commentSchema).parse(MOCK_COMMENTS);

const defaultArgs = {
   comments: typedMockComments,
   isProfileScreen: true,
   onPostComment: (newCommentText: string) => alert(`New comment posted: ${newCommentText}`),
   onAdditionalButton: () => alert("Additional button clicked!"),
   onAuthorClick: () => alert("Username clicked!"),
}

export default meta;

function createCommentSectionStory(args: typeof defaultArgs): StoryObj<typeof ThreadCommentSection> {
   return {
      args,
      render: (storyArgs) => {
         const [comments, setComments] = useState(storyArgs.comments);

         const handleUpvote = (id: number) => {
            setComments((prev) =>
               prev.map((comment) => {
                  if (comment.id !== id) return comment;
                  if (comment.vote === "agree") {
                     return {
                        ...comment,
                        vote: undefined,
                        upvotes: comment.upvotes - 1,
                     };
                  } else {
                     return {
                        ...comment,
                        vote: "agree",
                        upvotes: comment.upvotes + 1,
                        downvotes:
                           comment.vote === "disagree"
                              ? comment.downvotes - 1
                              : comment.downvotes,
                     };
                  }
               })
            );
         };

         const handleDownvote = (id: number) => {
            setComments((prev) =>
               prev.map((comment) => {
                  if (comment.id !== id) return comment;
                  if (comment.vote === "disagree") {
                     return {
                        ...comment,
                        vote: undefined,
                        downvotes: comment.downvotes - 1,
                     };
                  } else {
                     return {
                        ...comment,
                        vote: "disagree",
                        downvotes: comment.downvotes + 1,
                        upvotes:
                           comment.vote === "agree"
                              ? comment.upvotes - 1
                              : comment.upvotes,
                     };
                  }
               })
            );
         };

         return (
            <ThreadCommentSection
               {...storyArgs}
               comments={comments}
               onUpvote={handleUpvote}
               onDownvote={handleDownvote}
               onAdditionalButton={() => alert("Additional button clicked!")}
               onAuthorClick={() => alert("Username clicked!")}
            />
         );
      },
   };
}

export const CommentSectionOnProfile = createCommentSectionStory({
   ...defaultArgs,
   isProfileScreen: true,
});

export const CommentSectionWithPost = createCommentSectionStory({
   ...defaultArgs,
   isProfileScreen: false,
   onPostComment: (newCommentText: string) => {

      const newComment = {
         id: Date.now() as CommentId,
         commentText: newCommentText,
         author: "new_user",
         date: new Date(),
         upvotes: 0,
         downvotes: 0,
         vote: undefined
      }

      defaultArgs.comments.push(commentSchema.parse(newComment));
   },
});