import {FC, useState} from "react";
import {View, Text, TouchableOpacity} from "react-native";
import tw from "@/utility/tw";

type SwitchState = "login" | "register";

interface LoginRegisterSwitchProps {
   onSelect: (state: SwitchState) => void;
   initialState?: SwitchState;
}

const LoginRegisterSwitch: FC<LoginRegisterSwitchProps> = ({onSelect, initialState = "login"}) => {
   const [selectedState, setSelectedState] = useState<SwitchState>(initialState);

   const handleSelect = (state: SwitchState) => {
      setSelectedState(state);
      onSelect(state);
   };

   return (
      <View
         style={tw`flex-row items-center justify-center py-2 px-4 my-2`}
      >
         <TouchableOpacity
            style={tw`px-4 py-1`}
            onPress={() => handleSelect("login")}
            disabled={selectedState === "login"}
         >
            <Text
               style={[
                  tw`text-base font-vegur-bold`,
                  tw`${selectedState === "login" ? "text-secondary-100" : "text-secondary-300"}`
               ]}
            >
               Login
            </Text>
         </TouchableOpacity>

         <View
            className="w-px h-5 bg-gray-400 mx-3"
         />

         <TouchableOpacity
            style={tw`px-4 py-1`}
            onPress={() => handleSelect("register")}
            disabled={selectedState === "register"}
         >
            <Text
               style={[
                  tw`text-base font-vegur-bold`,
                  tw`${selectedState === "register" ? "text-secondary-100" : "text-secondary-300"}`
               ]}
            >
               Register
            </Text>
         </TouchableOpacity>
      </View>
   );
};

export default LoginRegisterSwitch;
