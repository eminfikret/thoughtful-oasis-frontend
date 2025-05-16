import { FC } from "react";
import { View, Image, Text, TouchableOpacity } from "react-native";
import { Button } from "./Button/Button";
import CrossIcon from "@/assets/icons/CrossIcon";
import SearchIcon from "@/assets/icons/SearchIcon";
import ArrowLeftIcon from "@/assets/icons/ArrowLeftIcon";
import PlusIcon from "@/assets/icons/PlusIcon";
import { PRIMARY_100, SECONDARY_300 } from "@/constants/colors";
import { useRouter } from "expo-router";
import tw from "@/utility/tw";

type TopNavbarProps = {
   topLeftItem: "logo" | "back" | "cross",
   profilePictureUrl?: string,
   showCreatePostIcon: boolean,
   showSearchIcon: boolean
};

const logoPath = "@/assets/images/logo_short.png";

export const TopNavbar: FC<TopNavbarProps> = ({
   topLeftItem,
   profilePictureUrl,
   showCreatePostIcon = false,
   showSearchIcon = false }
) => {
   const router = useRouter();

   let TopLeftComponent = (<Text>Something went wrong</Text>);
   switch (topLeftItem) {
   case "logo":
      TopLeftComponent = (
         <View style={tw`w-16 h-16 items-center justify-center`}>
            <Image
               // Different use of the require syntax than importing a functional module
               // eslint-disable-next-line @typescript-eslint/no-require-imports
               source={require(logoPath)}
               style={tw`w-full h-full`}
            />
         </View>
      );
      break;
   case "back":
      TopLeftComponent = (
         <Button
            style={tw`p-0 bg-none shadow-none`}
            onPress={() => router.back()}
         >
            <ArrowLeftIcon fill={SECONDARY_300} />
         </Button>
      );
      break;
   case "cross":
      TopLeftComponent = (
         <Button
            onPress={() => router.back()}
            style={tw`p-0 bg-transparent shadow-none`}
         >
            <CrossIcon size={38} fill={SECONDARY_300} />
         </Button>
      );
      break;
   }

   return (
      <View style={tw`flex flex-row justify-between items-center py-2 px-3`}>
         {TopLeftComponent}
         <View style={tw`flex flex-row items-center gap-3`}>
            {showCreatePostIcon &&
               <Button
                  onPress={() => router.push("/create-post")}
                  style={tw`p-3`}
               >
                  <PlusIcon fill={PRIMARY_100} />
               </Button>}

            {showSearchIcon &&
               <Button
                  onPress={() => { }}
                  style={tw`p-3`}
               >
                  <SearchIcon fill={PRIMARY_100} />
               </Button>}

            <TouchableOpacity
               onPress={() => router.push("/profile")}
               style={tw`w-12 h-12 rounded-full overflow-hidden border-2 border-secondary-200`}
            >
               <Image
                  source={profilePictureUrl
                     ? { uri: profilePictureUrl }
                     : require("@/assets/images/blank_pfp.png")}
                  style={tw`w-full h-full`}
               />
            </TouchableOpacity>
         </View>
      </View>
   );
};
