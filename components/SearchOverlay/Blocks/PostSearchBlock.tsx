import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SearchBlockProps } from "../SearchOverlay";
import { PostShort } from "@/types/posts";
import tw from "@/utility/tw";

const dummyPosts: PostShort[] = [
   {
      title: "Ducks can't fly, bio",
      channel: "Biology",
      date: new Date(),
   }, {
      title: "Light isn't real, jhon",
      channel: "Physics",
      date: new Date(),
   }
];

export const PostSearchBlock = ({
   query,
   onLoadingChange
}: SearchBlockProps) => {
   const [results, setResults] = useState<PostShort[]>([]);

   useEffect(() => {
      onLoadingChange(true);

      const timeout = setTimeout(() => {
         const filtered = dummyPosts.filter((u) =>
            u.title.toLowerCase().includes(query.toLowerCase())
         );
         setResults(filtered);
         onLoadingChange(false);
      }, 300);

      return () => clearTimeout(timeout);
      // onLoadingChange is passed from SearchOverlay as an inline function
      // because its recreated every render, not a good idea to have it as useEffect dependency
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [query]);

   if (!results.length) return null;

   return (
      <View style={tw`mb-6`}>
         <Text style={tw`text-lg font-bold mb-2`}>Posts</Text>
         {results.map((post) => (
            <TouchableOpacity
               key={post.title}
               style={tw`p-3 border-b border-primary-300`}
               onPress={() => console.log("Post selected:", post)}
            >
               <Text>{post.title}</Text>
            </TouchableOpacity>
         ))}
      </View>
   );
};
