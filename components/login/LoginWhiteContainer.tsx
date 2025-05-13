import React, { ReactNode } from "react";
import { View, ViewStyle } from "react-native";

interface WhiteContainerProps {
  children: ReactNode;
  style?: ViewStyle;
  className?: string;
}

const WhiteContainer: React.FC<WhiteContainerProps> = ({ children, style, className }) => {
   return (
      <View style={[{
         backgroundColor: "white",
         borderRadius: 24,
         shadowColor: "#000",
         shadowOffset: { width: 0, height: 2 },
         shadowOpacity: 0.2,
         shadowRadius: 4,
         elevation: 5,
      }, style]} className={className}>
         {children}
      </View>
   );
};

export default WhiteContainer;
