import React, {useState} from "react";
import { View } from "react-native";
import Logo from "./LoginLogo";
import AppTextInput from "./LoginTextInput";
import AppButton from "../Button";
import PopUpNotification from "@/components/PopUpNotification";
import requestApiHandler from "@/utility/requestApiHandler";
import {saveToken} from "@/redux/slices/tokenSlice";
import {useDispatch} from "react-redux";
import {useRouter} from "expo-router";
import {registrationCredentialsErrorCheckHandler,
   registrationCredentialsStatusErrorHandler} from "@/utility/registerCredentialsErrorHandler";

const RegistrationCredentials = () => {

   const dispatch = useDispatch();

   const router = useRouter();
   const [firstName, setFirstName] = useState("");
   const [lastName, setLastName] = useState("");
   const [email, setEmail] = useState("");
   const [username, setUsername] = useState("");
   const [password, setPassword] = useState("");
   const [password2, setPassword2] = useState("");
   const [error, setError] = useState<string | null>(null);

   const handleRegister = async () => {
      setError(null);
      await new Promise(resolve => setTimeout(resolve, 0));
      const credentialsCheck =
      registrationCredentialsErrorCheckHandler(firstName, lastName, username, password, password2, email);
      if (credentialsCheck) {
         setError(credentialsCheck);
      } else {
         try {
            const responseRegister = await requestApiHandler({
               endpoint: "/api/v1/users/register/",
               method: "POST",
               data: {
                  username: username,
                  password: password,
                  password2: password2,
                  email: email,
                  firstName: firstName,
                  lastName: lastName
               },
            });
            if (responseRegister.status !== 400) {
               const responseLogin = await requestApiHandler({
                  endpoint: "/api/v1/users/login/",
                  method: "POST",
                  data: {
                     username: username,
                     password: password,
                  },
               });
               dispatch(saveToken(responseLogin.token));
               router.push("/home-feed");
            }
         } catch (err: any) {
            setError(registrationCredentialsStatusErrorHandler(err));
         }
      }
   };

   return (
      <View className="w-full">
         <View className="w-full max-w-sm mx-auto flex flex-col items-center">
            <Logo />
            <View className="mt-4 w-full flex flex-col items-stretch">
               <AppTextInput
                  label="First name"
                  placeholder="Enter your first name"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={firstName}
                  onChangeText={setFirstName}
               />
               <AppTextInput
                  label="Last name"
                  placeholder="Enter your last name"
                  autoCapitalize="words"
                  autoCorrect={false}
                  value={lastName}
                  onChangeText={setLastName}
               />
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
               />
               <AppTextInput
                  label="Repeat the password"
                  placeholder="Repeat your password"
                  secureTextEntry
                  value={password2}
                  onChangeText={setPassword2}
               />
               <AppTextInput
                  label="Email"
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={setEmail}
               />
               {error && (
                  <PopUpNotification text={error} type={"error"} />
               )}
               <AppButton
                  title="Register"
                  onPress={() => {
                     handleRegister();
                  }}
                  className="rounded-full bg-secondary-300 text-white px-8 py-2 text-lg
                  font-vegur-bold items-center shadow-md"
               />
            </View>
         </View>
      </View>
   );
};

export default RegistrationCredentials;
