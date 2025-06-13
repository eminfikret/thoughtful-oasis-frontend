import { FC, useState } from "react";
import { View, Image, Text } from "react-native";
import { Button } from "../Button/Button";
import CrossIcon from "@/assets/icons/CrossIcon";
import SearchIcon from "@/assets/icons/SearchIcon";
import ArrowLeftIcon from "@/assets/icons/ArrowLeftIcon";
import PlusIcon from "@/assets/icons/PlusIcon";
import { useRouter } from "expo-router";
import tw from "@/utility/tw";
import { Avatar } from "../User/Avatar/Avatar";
import SearchOverlay from "../SearchOverlay/SearchOverlay";
import { ChannelSearchBlock } from "../SearchOverlay/Blocks/ChannelSearchBlock";
import { UserSearchBlock } from "../SearchOverlay/Blocks/UserSearchBlock";
import { PostSearchBlock } from "../SearchOverlay/Blocks/PostSearchBlock";
import DotsIcon from "@/assets/icons/DotsIcon";
import { useAuthUser } from "@/hooks/auth/useAuthUser";

type TopNavbarProps = {
   topLeftItem: "logo" | "back" | "cross",
   profilePictureUrl?: string,
   showCreatePostIcon?: boolean,
   showSearchIcon?: boolean,
   showSearchOverlay?: boolean
   showMoreIcon?: boolean,
   onPressMore?: () => void,
};

export const TopNavbar: FC<TopNavbarProps> = ({
   topLeftItem,
   profilePictureUrl,
   showCreatePostIcon = false,
   showSearchIcon = false,
   showSearchOverlay = true,
   showMoreIcon = false,
   onPressMore,
}) => {
   const { id } = useAuthUser();

   const [overlayVisible, setOverlayVisible] = useState(false);
   const router = useRouter();

   let TopLeftComponent = (<Text>Something went wrong</Text>);
   switch (topLeftItem) {
   case "logo":
      TopLeftComponent = (
         <View style={tw`w-16 h-16 items-center justify-center`}>
            <Image
               // Different use of the require syntax than importing a functional module
               source={require("@/assets/images/logo_short.png")}
               style={tw`w-full h-full`}
            />
         </View>
      );
      break;
   case "back":
      TopLeftComponent = (
         <Button
            style={tw`p-0 bg-transparent shadow-none`}
            onPress={() => router.back()}
         >
            <ArrowLeftIcon width={38} height={38} fill={tw.color("bg-secondary-300")} />
         </Button>
      );
      break;
   case "cross":
      TopLeftComponent = (
         <Button
            style={tw`p-0 bg-transparent shadow-none`}
            onPress={() => router.back()}
         >
            <CrossIcon width={38} height={38} fill={tw.color("bg-secondary-300")} />
         </Button>
      );
      break;
   }

   return (
      <>
         <View style={tw`flex flex-row w-full justify-between items-center py-2 px-3`}>
            {TopLeftComponent}
            <View style={tw`flex flex-row items-center gap-3`}>
               {showCreatePostIcon &&
                  <Button
                     onPress={() => router.push("/post/create")}
                     style={tw`p-3`}
                  >
                     <PlusIcon fill={tw.color("bg-primary-100")} />
                  </Button>}

               {showMoreIcon && onPressMore && (
                  <Button
                     variant="secondary"
                     size="small"
                     style={tw`items-center justify-center rounded-full bg-primary-200 w-12 h-12 p-0`}
                     onPress={onPressMore}
                  >
                     <DotsIcon
                        width={40}
                        height={40}
                        fill={tw.color("bg-secondary-200")}
                     />
                  </Button>
               )}

               {showSearchIcon &&
                  <Button
                     onPress={() => setOverlayVisible(true)}
                     style={tw`p-3`}
                  >
                     <SearchIcon fill={tw.color("bg-primary-100")} />
                  </Button>
               }

               <Avatar
                  onPress={() => router.push(`/user/${id}`)}
                  uri={profilePictureUrl ? { uri: profilePictureUrl } : undefined}
                  size="md"
               />
            </View>
         </View >
         {showSearchOverlay &&
            <SearchOverlay
               visible={overlayVisible}
               onClose={() => setOverlayVisible(false)}
               blocks={[
                  {
                     key: "users",
                     render: (query, onLoadingChange) => (
                        <UserSearchBlock
                           query={query}
                           onLoadingChange={onLoadingChange}
                           onSelect={(user) => router.push(`/user/${user.id}`)}
                        />)
                  }, {
                     key: "channels",
                     render: (query, onLoadingChange) => (
                        <ChannelSearchBlock
                           query={query}
                           onLoadingChange={onLoadingChange}
                           onSelect={(channel) => router.push(`/channel/${channel.id}`)}
                        />)
                  }, {
                     key: "posts",
                     render: (query, onLoadingChange) => (
                        <PostSearchBlock
                           query={query}
                           onLoadingChange={onLoadingChange}
                           onSelect={(post) => router.push(`/post/${post.id}`)}
                        />)
                  }
               ]}
            />
         }
      </>
   );
};
