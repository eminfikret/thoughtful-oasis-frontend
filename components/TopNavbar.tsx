import { FC } from "react";
import { View, Image, Text, TouchableOpacity } from "react-native";
import IconButton from "./IconButton";
import CrossIcon from "@/assets/icons/CrossIcon";
import SearchIcon from "@/assets/icons/SearchIcon";
import ArrowLeftIcon from "@/assets/icons/ArrowLeftIcon";
import PlusIcon from "@/assets/icons/PlusIcon";
import { PRIMARY_100, SECONDARY_300 } from "@/constants/colors";
import { useRouter } from "expo-router";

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
         <View className="w-16 h-16 items-center justify-center">
            <Image
               // Different use of the require syntax than importing a functional module
               // eslint-disable-next-line @typescript-eslint/no-require-imports
               source={require(logoPath)}
               className="w-full h-full"
            />
         </View>
      );
      break;
   case "back":
      TopLeftComponent = (
         <IconButton onPress={() => router.back()} className="">
            <ArrowLeftIcon fill={SECONDARY_300} />
         </IconButton>
      );
      break;
   case "cross":
      TopLeftComponent = (
         <IconButton onPress={() => router.back()} className="">
            <CrossIcon size={38} fill={SECONDARY_300} />
         </IconButton>
      );
      break;
   }

   return (
      <View className="flex flex-row justify-between items-center py-2 px-3">
         {TopLeftComponent}
         <View className="flex flex-row items-center gap-3">
            {showCreatePostIcon &&
               <IconButton
                  size={40}
                  className="bg-secondary-200"
                  onPress={() => router.push("/create-post")}>
                  <PlusIcon fill={PRIMARY_100}/>
               </IconButton>}

            {showSearchIcon &&
               <IconButton
                  size={40}
                  className="bg-secondary-200"
                  onPress={() => { console.log("pressed search"); }}>
                  <SearchIcon fill={PRIMARY_100} />
               </IconButton>}

            <TouchableOpacity
               onPress={() => router.push("/profile")}
               className="w-12 h-12 rounded-full overflow-hidden border-2 border-secondary-200">
               <Image
                  source={profilePictureUrl
                     ? { uri: profilePictureUrl }
                     : require("@/assets/images/blank_pfp.png")}
                  className="w-full h-full"
               />
            </TouchableOpacity>
         </View>
      </View>
   );
};
