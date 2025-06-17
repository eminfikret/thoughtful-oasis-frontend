import React from "react";
import {
   Text, TextInput, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateChannelMutation } from "@/redux/api/channelsApi";
import { CreateChannel, CreateChannelSchema } from "@/schemas/channelSchema";
import { router } from "expo-router";

import tw from "@/utility/tw";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import { Button } from "@/components/Button/Button";
import { AppRoute } from "@/constants/routes";

export default function Index() {
   const [createChannel] = useCreateChannelMutation();

   const {
      control,
      handleSubmit,
      setError,
      formState: { errors, isValid, isSubmitting },
   } = useForm<CreateChannel>({
      resolver: zodResolver(CreateChannelSchema),
      defaultValues: {
         name: "",
         description: ""
      },
   });

   const onSubmit = async (data: CreateChannel) => {
      await createChannel(data).unwrap().then((channel) => {
         router.replace(AppRoute.Channel(channel.id));
      }).catch((error) => {
         setError("name", { message: error.data.error });
      });
   };

   const canSubmit = isValid && !isSubmitting;

   return (
      <SafeAreaView style={tw`flex-1 bg-primary-100`}>
         <TopNavbar topLeftItem="cross" showSearchIcon />
          
         <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={tw`flex-1`}
         >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
               <View style={tw`flex-1`}>
                  <View style={tw`flex-1 p-5 gap-5 pb-24`}>
                     <Controller
                        control={control}
                        name="name"
                        render={({ field }) => (
                           <>
                              <TextInput
                                 placeholder="e.g. Climate Science"
                                 placeholderTextColor={tw.color("text-primary-300")}
                                 value={field.value}
                                 onChangeText={field.onChange}
                                 style={tw`text-4xl font-vegur-bold text-secondary-300 border-b-2 border-secondary-200 pb-4`}
                              />
                              {errors.name && (
                                 <Text style={tw`font-vegur text-falsey  text-sm mt-1`}>{errors.name.message}</Text>
                              )}
                           </>
                        )}
                     />

                     <Controller
                        control={control}
                        name="description"
                        render={({ field }) => (
                           <>
                              <TextInput
                                 placeholder="e.g. A space to discuss and verify emerging climate facts."
                                 placeholderTextColor={tw.color("text-primary-300")}
                                 value={field.value}
                                 textAlignVertical="top"
                                 onChangeText={field.onChange}
                                 multiline
                                 style={tw`flex-1 text-xl font-vegur text-secondary-300`}
                              />
                              {errors.description && (
                                 <Text style={tw`font-vegur text-falsey text-sm mt-1`}>{errors.description.message}</Text>
                              )}
                           </>
                        )}
                     />
                  </View>

                  <View style={tw`absolute bottom-5 left-5 right-5`}>
                     <Button
                        variant="secondary"
                        disabled={!canSubmit}
                        onPress={handleSubmit(onSubmit)}
                     >
                        <Text style={tw`text-lg font-vegur-bold text-white`}>
                           {isSubmitting ? "Creating..." : "Create Channel"}
                        </Text>
                     </Button>
                  </View>
               </View>

            </TouchableWithoutFeedback>
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
}
