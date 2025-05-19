import React, { useState, useRef } from "react";
import {View, Animated, Text} from "react-native";
import AppTextInput from "./LoginTextInput";
import {Button} from "@/components/Button/Button"
import PopUpNotification from "@/components/PopUpNotification";
import {
   stepOneErrorHandler,
   stepTwoErrorHandler,
   stepThreeErrorHandler,
   registrationCredentialsStatusErrorHandler,
  checkUsernameAndEmailExistence
} from "@/utility/registerCredentialsErrorHandler";
import requestApiHandler from "@/utility/requestApiHandler";
import {saveToken} from "@/redux/slices/tokenSlice";
import {useDispatch} from "react-redux";
import {router} from "expo-router";
import tw from "@/utility/tw";

const RegistrationCredentials = () => {
   const [step, setStep] = useState(1);
   const [error, setError] = useState<string | null>(null);
   const dispatch = useDispatch();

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
      await stepTwoErrorHandler(username, email, setError, async (validStep) => {
         setError(null);
         await new Promise((resolve) => setTimeout(resolve, 0));
         try {
            const query = new URLSearchParams({
               username,
               email,
            }).toString();

            const responseUsernameEmailCheck = await requestApiHandler({
               endpoint: `/api/v1/users/check-availability/?${query}`,
               method: "GET",
            });

            await checkUsernameAndEmailExistence(responseUsernameEmailCheck.username_exists,
              responseUsernameEmailCheck.email_exists, setError, validStep, animateStepChange)

         } catch (err: any) {
            setError(registrationCredentialsStatusErrorHandler(err));
         }
      });
   };


   const handleRegister = async () => {
      setError(null);
      await new Promise((resolve) => setTimeout(resolve, 0));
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
               lastName: lastName,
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
   };

   const onRegister = async () => {
      await stepThreeErrorHandler(
         password,
         password2,
         username,
         email,
         setError,
         handleRegister
      );
   };

   return (
     <View className="flex-row gap-x-4 mt-4 items-center justify-center self-center">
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
                        <Text style={tw`text-lg text-primary-100 font-vegur-bold`}>Next</Text>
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
                  <View className="flex-row gap-x-4 mt-2 items-center justify-center self-center">
                     <Button variant={"primary"} style={tw`w-28 h-12`}
                             onPress={()=>animateStepChange(1)}>
                        <Text style={tw`text-lg text-primary-100 font-vegur-bold`}>Back</Text>
                     </Button>
                     <Button variant={"primary"} style={tw`w-28 h-12`}
                             onPress={()=>onNextStepTwo()}>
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
                  <View className="flex-row gap-x-4 mt-2 items-center justify-center self-center">
                     <Button variant={"primary"} size={"medium"} style={tw`w-28 h-12`}
                             onPress={()=>animateStepChange(2)}>
                        <Text style={tw`text-lg text-primary-100 font-vegur-bold`}>Back</Text>
                     </Button>
                     <Button variant={"primary"} size={"medium"} style={tw`w-28 h-12`}
                             onPress={()=> onRegister()}>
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