import {FC, useRef, useEffect} from 'react';
import {View, Text, TouchableOpacity, Animated, Easing, StyleProp, ViewStyle} from 'react-native';
import tw from '@/utility/tw';
import {
   ArrayOfClaimWithFactCheck,
   ArrayOfClaimWithAnalyzedFactCheck,
} from "@/schemas/claimSchema";

interface FactCheckBlurbProps {
   isLoading: boolean;
   depth?: number;
   claims?: ArrayOfClaimWithFactCheck | ArrayOfClaimWithAnalyzedFactCheck | undefined;
   style?: StyleProp<ViewStyle>;
}

export const FactCheckBlurb: FC<FactCheckBlurbProps> = ({
                                                           depth = 0,
                                                           claims,
                                                           isLoading = true,
                                                           style,
                                                        }) => {

   const animatedOpacity = useRef(new Animated.Value(1)).current;

   const supportedCount = claims
      ? claims.filter(r => r.factCheck.verdict === 'supported').length
      : 0;
   const contradictedCount = claims
      ? claims.filter(r => r.factCheck.verdict === 'contradicted').length
      : 0;
   const notFoundCount = claims
      ? claims.filter(r => r.factCheck.verdict === 'not_found').length
      : 0;

   const openOverlay = async () => {
      console.log("Dan put here overlay open logic"); //TODO: Implement overlay logic
   }

   const INITIAL_FONT_SIZE = 14;
   const SCALED_FONT_SIZE = INITIAL_FONT_SIZE - (depth * 0.7);

   useEffect(() => {
      if (isLoading) {
         Animated.loop(
            Animated.sequence([
               Animated.timing(animatedOpacity, {
                  toValue: 0.5,
                  duration: 600,
                  easing: Easing.inOut(Easing.ease),
                  useNativeDriver: true,
               }),
               Animated.timing(animatedOpacity, {
                  toValue: 1,
                  duration: 600,
                  easing: Easing.inOut(Easing.ease),
                  useNativeDriver: true,
               }),
            ]),
         ).start();
      } else {

         animatedOpacity.stopAnimation();
         animatedOpacity.setValue(1);
      }
   }, [isLoading, animatedOpacity]);

   return (
      <TouchableOpacity
         onPress={openOverlay}
         activeOpacity={0.7}
         disabled={isLoading}
         style={style}
      >
         <Animated.View
            style={[
               tw`flex-row items-start py-1 rounded-xl bg-transparent shadow-sm`,
               {opacity: isLoading ? animatedOpacity : 1},
            ]}
         >
            <View style={tw`flex-row`}>
               <Text style={[tw`text-sm font-vegur text-green-700`,
                  { fontSize: SCALED_FONT_SIZE }]}>Supported: </Text>
               <Text style={[tw`text-sm font-vegur-bold text-green-800`,
                  { fontSize: SCALED_FONT_SIZE }]}>{isLoading ? '--' : supportedCount}</Text>
            </View>

            <View style={tw`flex-row ml-2`}>
               <Text style={[tw`text-sm font-vegur text-red-700`,
                  { fontSize: SCALED_FONT_SIZE }]}>Contradicted: </Text>
               <Text style={[tw`text-sm font-vegur-bold text-red-800`,
                  { fontSize: SCALED_FONT_SIZE }]}>{isLoading ? '--' : contradictedCount}</Text>
            </View>

            <View style={tw`flex-row ml-2`}>
               <Text style={[tw`text-sm font-vegur text-gray-600`,
                  { fontSize: SCALED_FONT_SIZE }]}>Not Found: </Text>
               <Text style={[tw`text-sm font-vegur-bold text-gray-700`,
                  { fontSize: SCALED_FONT_SIZE }]}>{isLoading ? '--' : notFoundCount}</Text>
            </View>
         </Animated.View>
      </TouchableOpacity>
   );
};