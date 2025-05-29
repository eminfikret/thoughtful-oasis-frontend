import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SearchBlockProps } from "../SearchOverlay";
import tw from "@/utility/tw";
import { UserShort } from "@/types/users";

const dummyUsers: UserShort[] = [
   { id: 1, username: "jhondoe", firstName: "Jhon", lastName: "Doe"},
   { id: 2, username: "janedoe", firstName: "Jane", lastName: "Doe"},
   { id: 3, username: "hideok", firstName: "Hideo", lastName: "Kojima"}
];

export function UserSearchBlock({ query, onLoadingChange }: SearchBlockProps) {
   const [results, setResults] = useState<UserShort[]>([]);

   useEffect(() => {
      onLoadingChange(true);

      const timeout = setTimeout(() => {
         const filtered = dummyUsers.filter((u) =>
            u.username.toLowerCase().includes(query.toLowerCase())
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
         <Text style={tw`text-lg font-bold mb-2`}>Users</Text>
         {results.map((user) => (
            <TouchableOpacity
               key={user.id}
               style={tw`p-3 border-b border-primary-300`}
               onPress={() => console.log("User selected:", user)}
            >
               <Text>{user.username}</Text>
            </TouchableOpacity>
         ))}
      </View>
   );
}
