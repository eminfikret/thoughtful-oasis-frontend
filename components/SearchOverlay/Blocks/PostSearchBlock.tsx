import { useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SearchBlockProps } from "../SearchOverlay";
import tw from "@/utility/tw";
import { useGetPostsQuery } from "@/redux/api/postsApi";

interface PostSearchProps extends SearchBlockProps {
   onSelect?: (arg: Post) => void
}

export const PostSearchBlock = ({
   query,
   onLoadingChange,
   onSelect = () => { }
}: PostSearchProps) => {
   const { data, isLoading, isFetching, isSuccess, isError } = useGetPostsQuery({ search: query });
   const posts = data?.results ?? [];
   let content;

   useEffect(() => {
      onLoadingChange(isFetching);
   }, [isFetching, onLoadingChange]);

   if (isSuccess) {
      content = posts.map((post) => (
         <TouchableOpacity
            key={post.id}
            style={tw`p-3 border-b border-primary-300`}
            onPress={() => onSelect(post)}
         >
            <Text>{post.title}</Text>
         </TouchableOpacity>
      ));
   } else if (isLoading) {
      content = <Text>Loading. . .</Text>;
   }
   else if (isError) {
      content = <Text>Error</Text>;
   }

   return (
      <View style={tw`mb-6`}>
         <Text style={tw`text-lg font-bold mb-2`}>Posts</Text>
         {content}
      </View>);
};
