import { FC, useState } from "react";
import { View, Image, Text } from "react-native";
import { Button } from "../Button/Button";
import CrossIcon from "@/assets/icons/CrossIcon";
import SearchIcon from "@/assets/icons/SearchIcon";
import ArrowLeftIcon from "@/assets/icons/ArrowLeftIcon";
import PlusIcon from "@/assets/icons/PlusIcon";
import { router } from "expo-router";
import tw from "@/utility/tw";
import { Avatar } from "../User/Avatar/Avatar";
import SearchOverlay from "../SearchOverlay/SearchOverlay";
import { ChannelSearchBlock } from "../SearchOverlay/Blocks/ChannelSearchBlock";
import { UserSearchBlock } from "../SearchOverlay/Blocks/UserSearchBlock";
import { PostSearchBlock } from "../SearchOverlay/Blocks/PostSearchBlock";
import DotsIcon from "@/assets/icons/DotsIcon";
import LeaveIcon from "@/assets/icons/LeaveIcon";
import { useAppDispatch } from "@/redux/hooks";
import { clearSession } from "@/redux/slices/authSlice";
import { AppRoute } from "@/constants/routes";
import { useAuthUser } from "@/hooks/auth/useAuthUser";
import { CreateMenuModal } from "../Menu/CreateMenu/CreateMenuModal";

type TopNavbarProps = {
   topLeftItem: "logo" | "back" | "cross",
   profilePictureUrl?: string,
   showProfileIcon?: boolean,
   showCreateIcon?: boolean,
   showSearchIcon?: boolean,
   showSearchOverlay?: boolean
   showMoreIcon?: boolean,
   onPressMore?: () => void,
};

export const TopNavbar: FC<TopNavbarProps> = ({
   topLeftItem,
   profilePictureUrl,
   showProfileIcon = true,
   showCreateIcon = false,
   showSearchIcon = false,
   showSearchOverlay = true,
   showMoreIcon = false,
   onPressMore,
}) => {
   const user = useAuthUser();

   const [isCreateMenuVisible, setIsCreateMenuVisible] = useState(false);

   const [overlayVisible, setOverlayVisible] = useState(false);
   const dispatch = useAppDispatch();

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
            <ArrowLeftIcon
               width={38}
               height={38}
               fill={tw.color("bg-secondary-300")} />
         </Button>
      );
      break;
   case "cross":
      TopLeftComponent = (
         <Button
            style={tw`p-0 bg-transparent shadow-none`}
            onPress={() => router.back()}
         >
            <CrossIcon
               width={38}
               height={38}
               fill={tw.color("bg-secondary-300")} />
         </Button>
      );
      break;
   }

   const handleLogOut = () => {
      dispatch(clearSession());
      router.replace(AppRoute.Login);
      dispatch({ type: "RESET_STORE" });
   };

   if (!user) return null;

   return (
      <>
         <View style={tw`flex flex-row w-full justify-between items-center py-2 px-3`}>
            {TopLeftComponent}
            <View style={tw`flex flex-row items-center gap-3`}>
               {showCreateIcon && (
                  <>
                     <Button
                        onPress={() => setIsCreateMenuVisible(true)}
                        style={tw`p-3`}
                     >
                        <PlusIcon fill={tw.color("bg-primary-100")} />
                     </Button>

                     <CreateMenuModal
                        isVisible={isCreateMenuVisible}
                        onCreateChannel={() => {
                           setIsCreateMenuVisible(false);
                           setTimeout(() => {
                              router.push(AppRoute.CreateChannel);
                           }, 300);
                        }}
                        onCreatePost={() => {
                           setIsCreateMenuVisible(false);
                           setTimeout(() => {
                              router.push(AppRoute.CreatePost);
                           }, 300);
                        }}
                        onClose={() => setIsCreateMenuVisible(false)}
                     />
                  </>
               )}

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

               {showProfileIcon &&
                   <Avatar
                      onPress={() => router.push(AppRoute.User(user.id))}
                      uri={profilePictureUrl ? { uri: profilePictureUrl } : undefined}
                      size="md"
                   />
               }

               <Button
                  onPress={handleLogOut}
                  style={tw`p-3`}
               >
                  <LeaveIcon stroke={tw.color("bg-primary-100")} />
               </Button>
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
                           onSelect={(user) => {
                              setOverlayVisible(false);
                              router.push(AppRoute.User(user.id));
                           }}
                        />)
                  }, {
                     key: "channels",
                     render: (query, onLoadingChange) => (
                        <ChannelSearchBlock
                           limit={7}
                           query={query}
                           onLoadingChange={onLoadingChange}
                           onSelect={(channel) => {
                              setOverlayVisible(false);
                              router.push(AppRoute.Channel(channel.id));
                           }}
                        />)
                  }, {
                     key: "posts",
                     render: (query, onLoadingChange) => (
                        <PostSearchBlock
                           query={query}
                           onLoadingChange={onLoadingChange}
                           onSelect={(post) => {
                              setOverlayVisible(false);
                              router.push(AppRoute.Post(post.id));
                           }}
                        />)
                  }
               ]}
            />
         }
      </>
   );
};
