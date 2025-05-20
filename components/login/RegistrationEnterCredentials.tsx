import { useState, useRef } from "react";
import { View, Animated } from "react-native";
import AppTextInput from "./LoginTextInput";
import AppButton from "../Button";
import PopUpNotification from "@/components/PopUpNotification";
import {
   stepOneErrorHandler,
   stepTwoErrorHandler,
   stepThreeErrorHandler,
} from "@/utility/registerCredentialsErrorHandler";
import { useLogin } from "@/hooks/auth/useLogin";
import {useRegistration} from "@/hooks/auth/useRegistration";

const RegistrationCredentials = () => {
   const [step, setStep] = useState(1);
   const [error, setError] = useState<string | null>(null);

   const { handleLogin } = useLogin();
   const { handleRegister } = useRegistration();

   // Input states
   const [firstName, setFirstName] = useState("");
   const [lastName, setLastName] = useState("");
   const [username, setUsername] = useState("");
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [password2, setPassword2] = useState("");

   // Animation state
   const animation = useRef(new Animated.Value(1)).current;

   // Animate step transitions
   const animateStepChange = (nextStep: number) => {
      Animated.timing(animation, {
         toValue: 0,
         duration: 200,
         useNativeDriver: true,
      }).start(() => {
         setStep(nextStep);
         Animated.timing(animation, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
         }).start();
      });
   };

   // Handlers to wrap validation + animation + step change
   const onNextStepOne = async () => {
      await stepOneErrorHandler(firstName, lastName, setError, (validStep) => {
         animateStepChange(validStep);
      });
   };

   const onNextStepTwo = async () => {
      await stepTwoErrorHandler(username, email, setError, (validStep) => {
         animateStepChange(validStep);
      });
   };


   const handleSubmit = async () => {
      setError(null);
      await new Promise((resolve) => setTimeout(resolve, 0));

      try {
         await handleRegister({
            username,
            password,
            password2,
            email,
            firstName,
            lastName,
         });
         await handleLogin({ username, password });
      } catch (err: any) {
         const fallbackError =
             err?.data?.error ??
             (() => {
                const errorData = err?.data;
                if (errorData && typeof errorData === "object") {
                   const firstField = Object.keys(errorData)[0];
                   const fieldErrors = errorData[firstField];

                   if (Array.isArray(fieldErrors) && fieldErrors.length > 0) {
                      return fieldErrors[0];
                   }
                }
                return "An unexpected error occurred.";
             })();

         setError(fallbackError);
      }
   };

   const onRegister = async () => {
      await stepThreeErrorHandler(
         password,
         password2,
         username,
         email,
         setError,
         handleSubmit
      );
   };

   return (
      <View className="mt-4 w-full max-w-sm mx-auto flex flex-col items-center">
         <Animated.View
            style={{
               opacity: animation,
               transform: [
                  {
                     translateX: animation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [50, 0],
                     }),
                  },
               ],
               width: "100%",
            }}
         >
            {step === 1 && (
               <>
                  <AppTextInput
                     label="First name"
                     placeholder="Enter your first name"
                     value={firstName}
                     onChangeText={setFirstName}
                     autoCapitalize="words"
                     autoCorrect={false}
                  />
                  <AppTextInput
                     label="Last name"
                     placeholder="Enter your last name"
                     value={lastName}
                     onChangeText={setLastName}
                     autoCapitalize="words"
                     autoCorrect={false}
                  />
                  <AppButton
                     title="Next"
                     onPress={onNextStepOne}
                     className="rounded-full bg-secondary-300 text-white px-8
                  py-3 mt-4 font-vegur-bold shadow-md items-center"
                  />
               </>
            )}

            {step === 2 && (
               <>
                  <AppTextInput
                     label="Username"
                     placeholder="Enter your username"
                     value={username}
                     onChangeText={setUsername}
                     autoCapitalize="none"
                     autoCorrect={false}
                  />
                  <AppTextInput
                     label="Email"
                     placeholder="Enter your email"
                     value={email}
                     onChangeText={setEmail}
                     autoCapitalize="none"
                     autoCorrect={false}
                  />
                  <View className="flex-row gap-x-4 mt-4">
                     <AppButton
                        title="Back"
                        onPress={() => animateStepChange(1)}
                        className="flex-1 rounded-full bg-secondary-300 text-white py-3
                     font-vegur-bold shadow-md items-center"
                     />
                     <AppButton
                        title="Next"
                        onPress={onNextStepTwo}
                        className="flex-1 rounded-full bg-secondary-300 text-white py-3
                     font-vegur-bold shadow-md items-center"
                     />
                  </View>
               </>
            )}

            {step === 3 && (
               <>
                  <AppTextInput
                     label="Password"
                     placeholder="Enter your password"
                     secureTextEntry
                     value={password}
                     onChangeText={setPassword}
                     autoCapitalize="none"
                     autoCorrect={false}
                  />
                  <AppTextInput
                     label="Repeat password"
                     placeholder="Repeat your password"
                     secureTextEntry
                     value={password2}
                     onChangeText={setPassword2}
                     autoCapitalize="none"
                     autoCorrect={false}
                  />
                  <View className="flex-row gap-x-4 mt-4">
                     <AppButton
                        title="Back"
                        onPress={() => animateStepChange(2)}
                        className="flex-1 rounded-full bg-secondary-300 text-white py-3
                     font-vegur-bold shadow-md items-center"
                     />
                     <AppButton
                        title="Register"
                        onPress={onRegister}
                        className="flex-1 rounded-full bg-secondary-300 text-white py-3
                     font-vegur-bold shadow-md items-center"
                     />
                  </View>
               </>
            )}
            {error && <PopUpNotification text={error} type="error" />}
         </Animated.View>
      </View>
   );
};

export default RegistrationCredentials;