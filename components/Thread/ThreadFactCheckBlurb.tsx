import {FC, useRef, useEffect} from 'react';
import {View, Text, TouchableOpacity, Animated, Easing, StyleProp, ViewStyle} from 'react-native';
import tw from '@/utility/tw';
import {AnalyseClaimResponse} from "@/schemas/claimSchema";
import {useClaimAnalyse} from "@/hooks/claim/useClaim";

interface FactCheckBlurbProps {
   isVisible?: boolean;
   isLoading: boolean;
   text: string;
   analyzedClaim?: AnalyseClaimResponse | undefined;
   style?: StyleProp<ViewStyle>;
}

export const FactCheckBlurb: FC<FactCheckBlurbProps> = ({
                                                           analyzedClaim,
                                                           isLoading,
                                                           style,
                                                           text
                                                        }) => {

   const animatedOpacity = useRef(new Animated.Value(1)).current;

// Count verdicts if analyzedClaim is present
   const supportedCount = analyzedClaim
      ? analyzedClaim.results.filter(r => r.factCheck.verdict === 'supported').length
      : 0;
   const contradictedCount = analyzedClaim
      ? analyzedClaim.results.filter(r => r.factCheck.verdict === 'contradicted').length
      : 0;
   const notFoundCount = analyzedClaim
      ? analyzedClaim.results.filter(r => r.factCheck.verdict === 'not_found').length
      : 0;


   const {handleAnalyse} = useClaimAnalyse();
   const openOverlay = async () => {
      const claim = await handleAnalyse({text: text});
      console.log(claim)
   }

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
               tw`flex-row items-center justify-around py-3 px-4 rounded-xl bg-transparent shadow-sm`,
               {opacity: isLoading ? animatedOpacity : 1},
            ]}
         >
            <View style={tw`flex-row items-center`}>
               <Text style={tw`text-sm font-vegur text-green-700`}>Supported: </Text>
               <Text style={tw`text-sm font-vegur-bold text-green-800`}>{isLoading ? '--' : supportedCount}</Text>
            </View>

            <View style={tw`flex-row items-center ml-4`}>
               <Text style={tw`text-sm font-vegur text-red-700`}>Contradicted: </Text>
               <Text style={tw`text-sm font-vegur-bold text-red-800`}>{isLoading ? '--' : contradictedCount}</Text>
            </View>

            <View style={tw`flex-row items-center ml-4`}>
               <Text style={tw`text-sm font-vegur text-gray-600`}>NotFound: </Text>
               <Text style={tw`text-sm font-vegur-bold text-gray-700`}>{isLoading ? '--' : notFoundCount}</Text>
            </View>
         </Animated.View>
      </TouchableOpacity>
   );
};