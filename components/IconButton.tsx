import { ReactNode, FC } from "react";
import { TouchableOpacity, View } from "react-native";

type IconButtonProps = {
   className?: string;
   size?: number;
   children: ReactNode;
   onPress: () => void;
};

const IconButton: FC<IconButtonProps> = ({ className = "", size = 50, children, onPress }) => {
   return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
         <View className={`justify-center items-center rounded-full ${className}`} style={{
            width: size,
            height: size,
         }}>
            {children}
         </View>
      </TouchableOpacity>
   );
};

export default IconButton;
