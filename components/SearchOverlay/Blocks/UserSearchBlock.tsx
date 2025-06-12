import { useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SearchBlockProps } from "../SearchOverlay";
import { useGetUsersQuery } from "@/redux/api/usersApi";
import tw from "@/utility/tw";
import { User } from "@/schemas/userSchema";
import { Avatar } from "@/components/User/Avatar/Avatar";

interface UserSearchProps extends SearchBlockProps {
   onSelect?: (arg: User) => void
}

export const UserSearchBlock = ({
   query,
   onLoadingChange,
   onSelect = () => { }
}: UserSearchProps) => {
   //TODO: backend needs user pagination and filtering
   const { data, isLoading, isFetching, isSuccess, isError } = useGetUsersQuery();
   const users = data ?? [];
   let content;

   useEffect(() => {
      onLoadingChange(isFetching);
   }, [isFetching, onLoadingChange]);

   if (isSuccess) {
      console.log(users);
      
      content =
         users.map((user) => (
            <TouchableOpacity
               key={user.id}
               style={tw`p-3 border-b border-primary-300 flex-row items-center`}
               onPress={() => onSelect(user)}
            >
               <Avatar uri={{ uri: user.profile?.profilePicture }} />
               <View style={tw`ml-3`}>
                  <Text style={tw`font-vegur-bold text-lg`}>{user.firstName} {user.lastName}</Text>
                  <Text style={tw`font-vegur-medium text-gray-500`}>@{user.username}</Text>
               </View>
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
         <Text style={tw`text-lg font-bold mb-2`}>Users</Text>
         {content}
      </View>
   );
};
