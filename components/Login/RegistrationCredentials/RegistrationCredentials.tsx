import { useState, useRef } from "react";
import { View, Animated, Text } from "react-native";
import AppTextInput from "@/components/Login/LoginTextInput/LoginTextInput";
import { Button } from "@/components/Button/Button";
import PopUpNotification from "@/components/PopUpNotification";
import {
   stepOneErrorHandler,
   stepTwoErrorHandler,
   stepThreeErrorHandler,
   checkUsernameAndEmailExistence,
} from "@/utility/registerCredentialsErrorHandler";
import { useLogin } from "@/hooks/auth/useLogin";
import { useRegistration } from "@/hooks/auth/useRegistration";
import { useLazyCheckAvailabilityQuery } from "@/redux/api/authApi";
import tw from "@/utility/tw";

const RegistrationCredentials = () => {
   const [step, setStep] = useState(1);
   const [error, setError] = useState<string | null>(null);

   const { handleLogin } = useLogin();
   const { handleRegister } = useRegistration();
   const [triggerCheckAvailability] = useLazyCheckAvailabilityQuery();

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
      const isValid = await stepTwoErrorHandler(username, email, setError);
      if (!isValid) return;

      try {
         const availabilityData = await triggerCheckAvailability({ username, email }).unwrap();
         const doesUsernameExist = availabilityData.usernameExists;
         const doesEmailExist = availabilityData.emailExists;
         await checkUsernameAndEmailExistence(
            doesUsernameExist,
            doesEmailExist,
            setError,
            animateStepChange
         );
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
      <View style={tw`flex-row gap-x-4 mt-4 items-center justify-center self-center`}>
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
                  <View style={tw`items-center`}>
                     <Button variant={"primary"} style={tw`w-82 h-14`} onPress={onNextStepOne}>
                        <Text style={tw`text-xl text-primary-100 font-vegur-bold`}>Next</Text>
                     </Button>
                  </View>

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
                  <View style={tw`flex-row gap-x-4 mt-2 items-center justify-center self-center`}>
                     <Button variant={"primary"} style={tw`w-28 h-12`} onPress={() => animateStepChange(1)}>
                        <Text style={tw`text-lg text-primary-100 font-vegur-bold`}>Back</Text>
                     </Button>
                     <Button variant={"primary"} style={tw`w-28 h-12`} onPress={() => onNextStepTwo()}>
                        <Text style={tw`text-lg text-primary-100 font-vegur-bold`}>Next</Text>
                     </Button>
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
                  <View style={tw`flex-row gap-x-4 mt-2 items-center justify-center self-center`}>
                     <Button variant={"primary"} size={"medium"} style={tw`w-28 h-12`} onPress={() => animateStepChange(2)}>
                        <Text style={tw`text-lg text-primary-100 font-vegur-bold`}>Back</Text>
                     </Button>
                     <Button variant={"primary"} size={"medium"} style={tw`w-28 h-12`} onPress={() => onRegister()}>
                        <Text style={tw`text-lg text-primary-100 font-vegur-bold`}>Register</Text>
                     </Button>
                  </View>

               </>
            )}
            {error && <PopUpNotification text={error} type="error" />}
         </Animated.View>
      </View>
   );
};

export default RegistrationCredentials;