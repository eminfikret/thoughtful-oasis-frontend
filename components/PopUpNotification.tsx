import { useState, useEffect, useRef, useCallback, FC } from "react";
import { Text, Animated, Easing, TouchableWithoutFeedback, ViewStyle } from "react-native";
import { getBackgroundColor } from "@/utility/popUpBackgroundColor";

interface PopupNotificationProps {
   text: string;
   type?: "success" | "error" | "info" | "warning";
   duration?: number;
   onClose?: () => void;
   position?: "top" | "bottom";
   animationType?: "slide" | "fade";
   customStyles?: ViewStyle;
}

const PopUpNotification: FC<PopupNotificationProps> = ({
                                                          text,
                                                          type = "info",
                                                          duration = 3000,
                                                          onClose,
                                                          position = "top",
                                                          animationType = "slide",
                                                          customStyles,
                                                       }) => {
   const [isVisible, setIsVisible] = useState(true);
   const animation = useRef(new Animated.Value(position === "top" ? -50 : 50)).current;
   const fadeAnim = useRef(new Animated.Value(0)).current;
   const scaleAnim = useRef(new Animated.Value(0.8)).current;
   const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

   const backgroundColor = useCallback((): string => {
      return getBackgroundColor(type);
   }, [type]);

   const slideIn = useCallback(() => {
      Animated.parallel([
         Animated.timing(animation, {
            toValue: position === "top" ? 20 : -20,
            duration: 400,
            easing: Easing.out(Easing.exp),
            useNativeDriver: true,
         }),
         Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 400,
            easing: Easing.out(Easing.exp),
            useNativeDriver: true,
         }),
      ]).start();
   }, [animation, position, scaleAnim]);

   const slideOut = useCallback(() => {
      Animated.parallel([
         Animated.timing(animation, {
            toValue: position === "top" ? -50 : 50,
            duration: 300,
            easing: Easing.in(Easing.exp),
            useNativeDriver: true,
         }),
         Animated.timing(scaleAnim, {
            toValue: 0.8,
            duration: 300,
            easing: Easing.in(Easing.exp),
            useNativeDriver: true,
         }),
      ]).start(() => {
         setIsVisible(false);
         onClose?.();
      });
   }, [animation, position, onClose, scaleAnim]);

   const fadeIn = useCallback(() => {
      Animated.parallel([
         Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 400,
            easing: Easing.out(Easing.exp),
            useNativeDriver: true,
         }),
         Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 400,
            easing: Easing.out(Easing.exp),
            useNativeDriver: true,
         }),
      ]).start();
   }, [fadeAnim, scaleAnim]);

   const fadeOut = useCallback(() => {
      Animated.parallel([
         Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 300,
            easing: Easing.in(Easing.exp),
            useNativeDriver: true,
         }),
         Animated.timing(scaleAnim, {
            toValue: 0.8,
            duration: 300,
            easing: Easing.in(Easing.exp),
            useNativeDriver: true,
         }),
      ]).start(() => {
         setIsVisible(false);
         onClose?.();
      });
   }, [fadeAnim, onClose, scaleAnim]);

   useEffect(() => {
      if (animationType === "slide") {
         slideIn();
      } else {
         fadeIn();
      }
      closeTimeout.current = setTimeout(() => {
         if (animationType === "slide") {
            slideOut();
         } else {
            fadeOut();
         }
      }, duration);
      return () => {
         if (closeTimeout.current) {
            clearTimeout(closeTimeout.current);
         }
      };
   }, [duration, slideIn, slideOut, animationType, fadeIn, fadeOut]);

   const clearCloseTimeout = () => {
      if (closeTimeout.current) {
         clearTimeout(closeTimeout.current);
      }
   };

   const handleDismiss = () => {
      clearCloseTimeout();
      if (animationType === "slide") {
         slideOut();
      } else {
         fadeOut();
      }
   };

   if (!isVisible) return null;

   const baseStyle: ViewStyle = {
      position: "absolute",
      left: 50,
      right: 50,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
      zIndex: 1000,
      top: position === "top" ? 0 : undefined,
      bottom: position === "bottom" ? 0 : undefined,
   };

   return (
     <TouchableWithoutFeedback onPress={handleDismiss}>
        <Animated.View
          style={[
             baseStyle,
             customStyles,
             {
                transform:
                  animationType === "slide"
                    ? [{ translateY: animation }, { scale: scaleAnim }]
                    : [{ scale: scaleAnim }],
                opacity: animationType === "fade" ? fadeAnim : 1,
                backgroundColor: backgroundColor(),
             },
          ]}
        >
           <Text className={"color-primary-100 text-sm items-center font-vegur-bold"}>
              {text}
           </Text>
        </Animated.View>
     </TouchableWithoutFeedback>
   );
};

export default PopUpNotification;