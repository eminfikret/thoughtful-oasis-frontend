import {useState} from "react";
import {Text, View} from "react-native";
import AppTextInput from "../LoginTextInput/LoginTextInput";
import { Button } from "@/components/Button/Button";
import PopUpNotification from "@/components/PopUpNotification";
import requestApiHandler from "@/utility/requestApiHandler";
import {loginCredentialsStatusErrorHandler , loginCredentialsCheckErrorHandler} from "@/utility/loginCredentialsErrorHandler";
import {saveToken} from "@/redux/slices/tokenSlice";
import {useDispatch} from "react-redux";
import {useRouter} from "expo-router";
import tw from "@/utility/tw";

const LoginCredentials = () => {

   const dispatch = useDispatch();

   const router = useRouter();
   const [username, setUsername] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState<string | null>(null);

   const handleLogin = async () => {
      setError(null);
      await new Promise(resolve => setTimeout(resolve, 0));
      const credentialsCheck = loginCredentialsCheckErrorHandler(username, password);
      if (credentialsCheck) {
         setError(credentialsCheck);
      } else {
         try {
            const response = await requestApiHandler({
               endpoint: "/api/v1/users/login/",
               method: "POST",
               data: {
                  username: username,
                  password: password,
               },
            });
            dispatch(saveToken(response.token));
            router.push("/home-feed");
         } catch (err: any) {
            setError(loginCredentialsStatusErrorHandler(err));
         }
      }
   };

   return (
      <View style={tw`w-full`}>
         <View style={tw`w-full max-w-sm mx-auto flex flex-col items-center`}>
            <View style={tw`mt-4 w-full flex flex-col items-stretch`}>
               <AppTextInput
                  label="Username"
                  placeholder="Enter your username"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={username}
                  onChangeText={setUsername}
               />
               <AppTextInput
                  label="Password"
                  placeholder="Enter your password"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
               />
               {error && (
                  <PopUpNotification text={error} type={"error"} />
               )}
               <View style={tw`items-center`}>
                  <Button variant={"primary"} size={"large"} style={tw`w-82 h-14`} onPress={handleLogin}>
                     <Text style={tw`text-xl text-primary-100 font-vegur-bold`}>Log In</Text>
                  </Button>
               </View>
            </View>
         </View>
      </View>
   );
};

export default LoginCredentials;
