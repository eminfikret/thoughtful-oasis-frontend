import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SearchBlockProps } from "../SearchOverlay";
import { useGetUsersQuery } from "@/redux/api/usersApi";
import { User } from "@/schemas/userSchema";
import { Avatar } from "@/components/User/Avatar/Avatar";
import tw from "@/utility/tw";

interface UserSearchProps extends SearchBlockProps {
   onSelect?: (arg: User) => void;
}

export const UserSearchBlock = ({
   query,
   onLoadingChange,
   onSelect = () => { },
}: UserSearchProps) => {
   const [users, setUsers] = useState<User[]>([]);
   const [offset, setOffset] = useState(0);
   const [hasMore, setHasMore] = useState(true);
   const [prevQuery, setPrevQuery] = useState("");

   const limit = 5;
   const shouldSkip = query.trim() === "";

   const { data, isFetching, isError } = useGetUsersQuery(
      { search: query, limit, offset },
      { skip: shouldSkip }
   );

   useEffect(() => {
      setOffset(0);
      setHasMore(true);
   }, [query]);

   useEffect(() => {
      if (!data?.results) return;

      setUsers((prev) => {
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

   if (users.length === 0 || query === "") return null;

   return (
      <View style={tw`mb-6`}>
         <Text style={tw`text-lg font-bold mb-2`}>Users</Text>

         {shouldSkip && <Text>Nothing found</Text>}

         {!shouldSkip &&
            users.map((user) => (
               <TouchableOpacity
                  key={user.id}
                  style={tw`p-3 border-b border-primary-300 flex-row items-center`}
                  onPress={() => onSelect(user)}
               >
                  <Avatar uri={user.profile?.profilePicture ? { uri: user.profile?.profilePicture } : undefined} />
                  <View style={tw`ml-3`}>
                     <Text style={tw`font-vegur-bold text-lg`}>
                        {user.firstName} {user.lastName}
                     </Text>
                     <Text style={tw`font-vegur-medium text-gray-500`}>
                        @{user.username}
                     </Text>
                  </View>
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
         {isError && <Text style={tw`text-red-500`}>Error loading users</Text>}
      </View>
   );
};
