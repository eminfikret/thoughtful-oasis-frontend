import {FC, useState} from "react";
import { View, Text, TouchableOpacity } from "react-native";

type SwitchState = "login" | "register";

interface LoginRegisterSwitchProps {
  onSelect: (state: SwitchState) => void;
  initialState?: SwitchState;
}

const LoginRegisterSwitch: FC<LoginRegisterSwitchProps> = ({ onSelect, initialState = "login" }) => {
   const [selectedState, setSelectedState] = useState<SwitchState>(initialState);

   const handleSelect = (state: SwitchState) => {
      setSelectedState(state);
      onSelect(state);
   };

   return (
      <View
         className="flex-row items-center justify-center bg-gray-200 rounded-full py-2 px-4 my-5"
      >
         <TouchableOpacity
            className="px-4 py-1"
            onPress={() => handleSelect("login")}
            disabled={selectedState === "login"}
         >
            <Text
               className={`text-base font-vegur-bold ${selectedState === "login" ? 
                  "color-secondary-100" : "color-secondary-300"}`}
            >
          Login
            </Text>
         </TouchableOpacity>

         <View
            className="w-px h-5 bg-gray-400 mx-3"
         />

         <TouchableOpacity
            className="px-4 py-1"
            onPress={() => handleSelect("register")}
            disabled={selectedState === "register"}
         >
            <Text
               className={`text-base font-vegur-bold ${selectedState === "register" ? 
                  "color-secondary-100" : "color-secondary-300"}`}
            >
          Register
            </Text>
         </TouchableOpacity>
      </View>
   );
};

export default LoginRegisterSwitch;
