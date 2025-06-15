import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SearchBlockProps } from "../SearchOverlay";
import tw from "@/utility/tw";
import { useGetPostsQuery } from "@/redux/api/postsApi";
import { Post } from "@/schemas/postSchema";

interface PostSearchProps extends SearchBlockProps {
   onSelect?: (arg: Post) => void;
}

export const PostSearchBlock = ({
   query,
   onLoadingChange,
   onSelect = () => { },
}: PostSearchProps) => {
   const [posts, setPosts] = useState<Post[]>([]);
   const [offset, setOffset] = useState(0);
   const [hasMore, setHasMore] = useState(true);
   const [prevQuery, setPrevQuery] = useState("");

   const limit = 6;
   const shouldSkip = query.trim() === "";

   const { data, isFetching, isError } = useGetPostsQuery(
      { search: query, limit, offset },
      { skip: shouldSkip }
   );

   useEffect(() => {
      setOffset(0);
      setHasMore(true);
   }, [query]);

   useEffect(() => {
      if (!data?.results) return;


      setPosts((prev) => {
         if (query !== prevQuery || offset === 0) {
            return data.results;
         }
         return [...prev, ...data.results];
      });

      setHasMore(data.results.length === limit);
      setPrevQuery(query);
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [data]);

   useEffect(() => {
      onLoadingChange(isFetching);
   }, [isFetching, onLoadingChange]);

   if (posts.length === 0 || query === "") return null;

   return (
      <View style={tw`mb-6`}>
         <Text style={tw`text-lg font-bold mb-2`}>Posts</Text>

         {shouldSkip && <Text>Nothing found</Text>}

         {!shouldSkip && posts.map((post) => (
            <TouchableOpacity
               key={post.id}
               style={tw`p-3 border-b border-primary-300`}
               onPress={() => onSelect(post)}
            >
               <Text style={tw`text-secondary-300`}>
                  <Text>@{post.author.username}{"\t"}</Text>
                  <Text style={tw`font-vegur-light`}>{new Date(post.createdAt).toDateString()}</Text>
               </Text>
               <Text style={tw`text-secondary-300 text-lg`}>{post.title}</Text>
               <Text
                  numberOfLines={1}
                  style={tw`font-vegur-medium`}
               >{post.content}</Text>
            </TouchableOpacity>
         ))}

         {hasMore && !isFetching && !isError && (
            <TouchableOpacity
               onPress={() => setOffset((prev) => prev + limit)}
               style={tw`p-3 bg-primary-100 rounded mt-2`}
            >
               <Text style={tw`text-center text-primary-800`}>Load More</Text>
            </TouchableOpacity>
         )}

         {isFetching && offset > 0 && <Text>Loading more...</Text>}

         {isError && <Text style={tw`text-red-500`}>Error loading posts</Text>}
      </View>
   );
};
