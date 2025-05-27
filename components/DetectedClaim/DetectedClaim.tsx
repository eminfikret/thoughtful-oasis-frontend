import ArrowLeftIcon from "@/assets/icons/ArrowLeftIcon";
import { forwardRef, useImperativeHandle, useRef } from "react";
import { View, Text, FlatList, Pressable, Animated, findNodeHandle } from "react-native";
import * as Linking from "expo-linking";
import tw from "@/utility/tw";   

type Verdict = "supported" | "contradicted" | "not found" | "invalid verdict type";

type Source = {
   url: string;
   title: string,
   date: string
}

type DetectedClaimProps = {
   enumeration: number,
   content: string,
   verdict: Verdict,
   sources: Source[]
};

export type DetectedClaimRef = {
   measure: (callback: Parameters<View["measure"]>[0]) => void;
   getNode: () => number | null;
   animateHighlight: () => void;
};

const ARROW_SIZE: number = 20;

export const toVerdict = (input: string): Verdict => {
   const validVerdicts: Verdict[] = ["supported", "contradicted", "not found"];
   if (validVerdicts.includes(input as Verdict)) {
      return input as Verdict;
   }
   // if this is returned, the backend call must be fixed
   return "invalid verdict type";
};

export const DetectedClaim = forwardRef<DetectedClaimRef, DetectedClaimProps>(
   ({ enumeration, verdict, content, sources }, ref) => {
      const bgAnim = useRef(new Animated.Value(0)).current;
      const localRef = useRef<View>(null);

      // Define how color is interpolated. From secondary to primary
      const backgroundColor = bgAnim.interpolate({
         inputRange: [0, 1],
         outputRange: [tw.color("bg-primary-100")!, tw.color("bg-secondary-100")!],
      });

      // Basically define what the parent sees when it uses the ref
      useImperativeHandle(ref, () => ({
         measure: (cb) => localRef.current?.measure(cb),
         getNode: () => findNodeHandle(localRef.current),
         animateHighlight: () => {
            Animated.sequence([
               Animated.timing(bgAnim, {
                  toValue: 1,
                  duration: 150,
                  useNativeDriver: false,
               }),
               Animated.timing(bgAnim, {
                  toValue: 0,
                  duration: 350,
                  useNativeDriver: false,
               }),
            ]).start();
         },
      }));

      return (
         <Animated.View ref={localRef} style={[tw`flex flex-col w-full p-2`, { backgroundColor }]}>
            <View style={tw`flex flex-row w-full items-start m-2`}>
               <Text style={tw`text-3xl font-vegur-bold text-secondary-100 mr-2`}>
                  {enumeration}.
               </Text>
               <View style={tw`flex flex-col flex-1 items-start`}>
                  <Text style={tw`text-secondary-300 pt-1 mb-1 pr-1`}>{content}</Text>
                  <View style={tw`flex flex-row`}>
                     <Text style={tw`font-vegur-medium text-xl text-secondary-300`}>Verdict: </Text>
                     <Text
                        style={tw.style(
                           "text-xl font-vegur-bold uppercase",
                           verdict === "supported" ? "text-truthy" : "",
                           verdict === "contradicted" ? "text-falsey" : "",
                           verdict === "not found" ? "text-grey-100" : ""
                        )}
                     >
                        {verdict}
                     </Text>
                  </View>
               </View>
            </View>
            <View style={tw`flex flex-col gap-1`}>
               {sources.map((item) => (
                  <Pressable
                     key={item.url}
                     style={tw`flex flex-row bg-primary-200 rounded-lg p-2 mb-1 justify-between`}
                     onPress={() => Linking.openURL(item.url)}
                  >
                     <Text style={tw`flex-shrink`}>
                        <Text style={tw`font-vegur-medium`}>{item.title}</Text>
                        <Text>{" " + item.date}</Text>
                     </Text>
                     <ArrowLeftIcon
                        width={ARROW_SIZE}
                        height={ARROW_SIZE}
                        fill={tw.color("bg-secondary-300")}
                        transform={"scale(-1,1)"}
                     />
                  </Pressable>
               ))}
            </View>
         </Animated.View>
      );
   }
);

DetectedClaim.displayName = "DetectedClaim";
