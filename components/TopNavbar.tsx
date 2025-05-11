import { FC } from "react";
import { View, Image, Text } from "react-native";
import IconButton from "./IconButton";
import CrossIcon from "@/assets/icons/CrossIcon";
import SearchIcon from "@/assets/icons/SearchIcon";

type TopNavbarProps = {
   topLeftItem: "logo" | "back" | "cross",
   profilePictureUrl?: string,
   showCreatePostIcon: boolean,
   showSearchIcon: boolean
};

export const TopNavbar: FC<TopNavbarProps> = ({
   topLeftItem,
   profilePictureUrl = "@/assets/image/blank_pfp.png",
   showCreatePostIcon = false,
   showSearchIcon = false }
) => {
   let TopLeftComponent;
   const topLeftComponentClassName = "";
   switch (topLeftItem) {
   case "logo":  
      TopLeftComponent = (<Image
         source={require("@/assets/images/logo_short.png")}
         className={`${topLeftComponentClassName}`}
      />);
   case "back":
      TopLeftComponent = (<IconButton onPress={() => console.log("pressed back")} className="">
         <CrossIcon rotation={45} />
      </IconButton>);
   case "cross":
      TopLeftComponent = (<IconButton onPress={() => console.log("pressed back")} className="">
         <CrossIcon rotation={0} />
      </IconButton>);
   default:
      TopLeftComponent = (<Text>Something went wrong</Text>); // TODO: not sure if this even can occur, look into it
   }

   return (
      <View className="flex flex-row justify-between">
         <View>
            {TopLeftComponent}
         </View>
         <View>
            {showCreatePostIcon && <IconButton onPress={() => { console.log("pressed create"); }}>
               <CrossIcon rotation={45} />
            </IconButton>}
            {showSearchIcon && <IconButton onPress={() => { console.log("pressed search"); }}>
               <SearchIcon />
            </IconButton>}

            <View className="w-24 h-24 rounded-full overflow-hidden bg-gray-200">
               <Image
                  source={{ uri: profilePictureUrl }}
                  className="w-full h-full object-cover"
                  resizeMode="cover"
               />
            </View>
         </View>
      </View>
   );
};
