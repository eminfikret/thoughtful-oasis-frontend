
import type { Meta, StoryObj } from "@storybook/react";
// import Thread, {FlatComment} from "./ThreadCommentSection";
// import { CommentId, commentSchema } from "@/schemas/commentSchema";
// import z3 from "zod";
// import { useState } from "react";

// const meta: Meta<typeof Thread> = {
//    title: "Components/Thread/ThreadCommentSection",
//    component: Thread,
// };

// const MOCK_COMMENTS = [
//    {
//       id: 1,
//       author: "janedoe",
//       date: new Date("2025-05-05T12:00:00Z"),
//       commentText: "This is a sample comment for demonstration purposes. " +
//          "However, this time, the comment text is significantly longer to test how the component handles long text. " +
//          "It should wrap correctly and allow users to expand it if necessary. " +
//          "The goal is to ensure that the UI remains user-friendly even with lengthy comments.",
//       upvotes: 1,
//       downvotes: 0,
//       vote: undefined,
//    },
//    {
//       id: 2,
//       author: "johndoe",
//       date: new Date("2025-05-05T12:00:00Z"),
//       commentText: "This is a great point! I completely agree with your perspective.",
//       upvotes: 5,
//       downvotes: 0,
//       vote: undefined,
//    },
//    {
//       id: 30,
//       author: "alice_smith",
//       date: new Date("2025-05-05T12:00:00Z"),
//       commentText: "I have a different view on this. Perhaps consider X, Y, and Z?",
//       upvotes: 2,
//       downvotes: 1,
//       vote: undefined,
//    },
//    {
//       id: 31,
//       parentId: 1,
//       author: "alice_smith",
//       date: new Date("2025-05-05T12:00:00Z"),
//       commentText: "This comment is a reply to the first comment. ",
//       upvotes: 2,
//       downvotes: 1,
//       vote: undefined,
//    },
//    {
//       id: 32,
//       parentId: 31,
//       author: "bob_reply",
//       date: new Date("2025-05-05T12:05:00Z"),
//       commentText: "Indeed, I think so too! This is a grandchild comment.",
//       upvotes: 1,
//       downvotes: 0,
//       vote: undefined,
//    },
//    {
//       id: 33,
//       parentId: 32,
//       author: "charlie_reply",
//       date: new Date("2025-05-05T12:10:00Z"),
//       commentText: "I'm a great-grandchild! You should see a 'more replies' button for my parent.",
//       upvotes: 0,
//       downvotes: 0,
//       vote: undefined,
//    },
// ];

// const typedMockComments: FlatComment[] = z3.array(commentSchema).parse(MOCK_COMMENTS);
// const defaultArgs = {
//    comments: typedMockComments,
//    isProfileScreen: true,
//    onPostComment: (newCommentText: string, parentId: number | null) =>
//       alert(`New comment posted: ${newCommentText} & ${parentId}`),
//    onAdditionalButton: () => alert("Additional button clicked!"),
//    onAuthorClick: () => alert("Username clicked!"),
// };

// export default meta;

// function createCommentSectionStory(args: typeof defaultArgs): StoryObj<typeof Thread> {
//    return {
//       args,
//       render: (storyArgs) => {
//          // Move hooks into a component
//          function Wrapper() {
//             const [comments, setComments] = useState(storyArgs.comments);

//             const handleUpvote = (id: number) => {
//                setComments((prev) =>
//                   prev.map((comment) => {
//                      if (comment.id !== id) return comment;
//                      if (comment.vote === "upvote") {
//                         return {
//                            ...comment,
//                            vote: undefined,
//                            upvotes: comment.upvotes - 1,
//                         };
//                      } else {
//                         return {
//                            ...comment,
//                            vote: "upvote",
//                            upvotes: comment.upvotes + 1,
//                            downvotes:
//                               comment.vote === "downvote"
//                                  ? comment.downvotes - 1
//                                  : comment.downvotes,
//                         };
//                      }
//                   })
//                );
//             };

//             const handleDownvote = (id: number) => {
//                setComments((prev) =>
//                   prev.map((comment) => {
//                      if (comment.id !== id) return comment;
//                      if (comment.vote === "downvote") {
//                         return {
//                            ...comment,
//                            vote: undefined,
//                            downvotes: comment.downvotes - 1,
//                         };
//                      } else {
//                         return {
//                            ...comment,
//                            vote: "upvote",
//                            downvotes: comment.downvotes + 1,
//                            upvotes:
//                               comment.vote === "upvote"
//                                  ? comment.upvotes - 1
//                                  : comment.upvotes,
//                         };
//                      }
//                   })
//                );
//             };

//             return (
//                <Thread
//                   {...storyArgs}
//                   comments={comments}
//                   onUpvote={handleUpvote}
//                   onDownvote={handleDownvote}
//                   onAdditionalButton={() => alert("Additional button clicked!")}
//                   onAuthorClick={() => alert("Username clicked!")}
//                />
//             );
//          }
//          return <Wrapper />;
//       },
//    };
// }

// export const CommentSectionOnProfile = createCommentSectionStory({
//    ...defaultArgs,
//    isProfileScreen: true,
// });

// export const CommentSectionWithPost = createCommentSectionStory({
//    ...defaultArgs,
//    isProfileScreen: false,
//    onPostComment: (newCommentText: string, parentId: number | null) => {

//       const newComment = {
//          id: Date.now() as CommentId,
//          commentText: newCommentText,
//          author: "new_user",
//          date: new Date(),
//          upvotes: 0,
//          downvotes: 0,
//          vote: undefined,
//          parentId: parentId,
//       };

//       defaultArgs.comments.push(commentSchema.parse(newComment));
//    },
// });export default {}
export default Meta;
