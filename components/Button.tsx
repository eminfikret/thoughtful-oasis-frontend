import {FC} from "react";
import { TouchableOpacity, Text, TouchableOpacityProps } from "react-native";

interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  className?: string;
}

const AppButton: FC<AppButtonProps> = ({
   onPress,
   title,
   className,
   ...rest
}) => {

   return (
      <TouchableOpacity
         className={className}
         onPress={onPress}
         {...rest}
      >
         <Text className={"font-vegur-bold text-3xl color-primary-100 "}>
            {title}
         </Text>
      </TouchableOpacity>
   );
};

export default AppButton;
