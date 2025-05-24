import React, { FC, useState } from "react";
import { View, Text, TextInput, ScrollView, TouchableOpacity } from "react-native";
import tw from "@/utility/tw";
import ReplyButton from "@/components/Thread/ThreadReplyButton";
import {Button} from "@/components/Button/Button";

interface CommentItemProps {
   username: string;
   date: string;
   commentText: string;
   upvotes: number;
   downvotes: number;
   onReplyClick: () => void;
   onUpvote: () => void;
   onDownvote: () => void;
}

const CommentItem: FC<CommentItemProps> = ({
   username,
   date,
   commentText,
   upvotes,
   downvotes,
   onReplyClick,
   onUpvote,
   onDownvote,
}) => {
   return (
      <View style={tw`bg-gray-100 p-4 mb-3 rounded-lg border border-gray-200`}>

         <View style={tw`flex-row justify-between items-center mb-2`}>
            <Text style={tw`font-vegur text-base text-gray-700`}>
               <Text style={tw`font-bold text-blue-800`}>@{username}</Text> ..... {date}
            </Text>
         </View>

         <Text style={tw`text-base text-gray-800 leading-snug mb-3`}>
            {commentText}
         </Text>

         <View style={tw`flex-row items-center justify-between`}>
            <View style={tw`flex-row items-center`}>

               <TouchableOpacity onPress={onDownvote} style={tw`flex-row items-center mr-4`}>
                  <Text style={tw`text-xl text-gray-500 mr-1`}>&times;</Text>
                  <Text style={tw`text-base text-gray-600`}>{downvotes}</Text>
               </TouchableOpacity>

               <TouchableOpacity onPress={onUpvote} style={tw`flex-row items-center`}>
                  <Text style={tw`text-xl text-blue-600 mr-1`}>&checkmark;</Text>
                  <Text style={tw`text-base text-gray-600`}>{upvotes}</Text>
               </TouchableOpacity>
            </View>

            <ReplyButton onClick={onReplyClick}/>
         </View>
      </View>
   );
};

interface JoinDiscussionProps {
   onPost: (comment: string) => void;
}

const JoinDiscussion: FC<JoinDiscussionProps> = ({ onPost }) => {
   const [comment, setComment] = useState("");

   const handlePost = () => {
      if (comment.trim()) {
         onPost(comment.trim());
         setComment(""); // Clear input after posting
      }
   };

   return (
      <View style={tw`bg-gray-200 p-4 rounded-lg flex-row items-center justify-between mt-4`}>
         <TextInput
            style={tw`flex-1 bg-white p-3 rounded-md text-base text-gray-800 mr-3`}
            placeholder="Join the discussion ..."
            placeholderTextColor={tw.color("gray-500")}
            value={comment}
            onChangeText={setComment}
            multiline
         />
         <Button
            onPress={handlePost}
            style={tw`bg-blue-600 px-6 py-3 rounded-md`}
         >
            <Text style={tw`text-white font-bold text-base`}>Post</Text>
         </Button>
      </View>
   );
};

// --- Main Comment Section Component ---
const App: FC = () => {
   const [comments, setComments] = useState([
      {
         id: "1",
         username: "janedoe",
         date: "05/05/2025",
         commentText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " +
            "Integer venenatis purus et leo finibus euismod eu vitae quam.",
         upvotes: 1,
         downvotes: 0,
      },
      {
         id: "2",
         username: "johndoe",
         date: "05/06/2025",
         commentText: "This is a great point! I completely agree with your perspective.",
         upvotes: 5,
         downvotes: 0,
      },
      {
         id: "3",
         username: "alice_smith",
         date: "05/07/2025",
         commentText: "I have a different view on this. Perhaps consider X, Y, and Z?",
         upvotes: 2,
         downvotes: 1,
      },
   ]);

   const handlePostComment = (newCommentText: string) => {
      const newComment = {
         id: String(comments.length + 1),
         username: "currentuser",
         date: new Date().toLocaleDateString("en-US"),
         commentText: newCommentText,
         upvotes: 0,
         downvotes: 0,
      };
      setComments([...comments, newComment]);
   };

   const handleUpvote = (id: string) => {
      setComments(comments.map(comment =>
         comment.id === id ? { ...comment, upvotes: comment.upvotes + 1 } : comment
      ));
   };

   const handleDownvote = (id: string) => {
      setComments(comments.map(comment =>
         comment.id === id ? { ...comment, downvotes: comment.downvotes + 1 } : comment
      ));
   };

   const handleReply = (id: string) => {
      console.warn(`Reply clicked for comment ID: ${id}`);
   };

   return (
      <View style={tw`flex-1 bg-gray-50 p-4`}>
         <Text style={tw`text-2xl font-bold text-gray-800 mb-4`}>Discussion</Text>

         <ScrollView style={tw`flex-1`}>
            {comments.map((comment) => (
               <CommentItem
                  key={comment.id}
                  username={comment.username}
                  date={comment.date}
                  commentText={comment.commentText}
                  upvotes={comment.upvotes}
                  downvotes={comment.downvotes}
                  onReplyClick={() => handleReply(comment.id)}
                  onUpvote={() => handleUpvote(comment.id)}
                  onDownvote={() => handleDownvote(comment.id)}
               />
            ))}
         </ScrollView>

         <JoinDiscussion onPost={handlePostComment} />
      </View>
   );
};

export default App;
