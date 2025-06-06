import z3 from "zod";

import { camelize } from "@/utility/camelize";
import {Comment, CommentSchema} from "@/schemas/commentSchema";

const RAW_COMMENTS = [
   {
      id: 1,
      author: "janedoe",
      date: new Date("2025-05-05T12:00:00Z"),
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
      date: new Date("2025-05-05T12:00:00Z"),
      commentText: "This is a great point! I completely agree with your perspective.",
      upvotes: 5,
      downvotes: 0,
      vote: undefined,
   },
   {
      id: 30,
      author: "alice_smith",
      date: new Date("2025-05-05T12:00:00Z"),
      commentText: "I have a different view on this. Perhaps consider X, Y, and Z?",
      upvotes: 2,
      downvotes: 1,
      vote: undefined,
   },
   {
      id: 31,
      parentId: 1,
      author: "alice_smith",
      date: new Date("2025-05-05T12:00:00Z"),
      commentText: "This comment is a reply to the first comment. ",
      upvotes: 2,
      downvotes: 1,
      vote: undefined,
   },
   {
      id: 32,
      parentId: 31,
      author: "bob_reply",
      date: new Date("2025-05-05T12:05:00Z"),
      commentText: "Indeed, I think so too! This is a grandchild comment.",
      upvotes: 1,
      downvotes: 0,
      vote: undefined,
   },
   {
      id: 33,
      parentId: 32,
      author: "charlie_reply",
      date: new Date("2025-05-05T12:10:00Z"),
      commentText: "I'm a great-grandchild! You should see a 'more replies' button for my parent.",
      upvotes: 0,
      downvotes: 0,
      vote: undefined,
   },
];

export const typedMockComments =
   z3.array(CommentSchema).parse(camelize<Comment>(RAW_COMMENTS));

