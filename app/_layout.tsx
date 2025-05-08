import { store } from "@/redux/store";
import { Stack } from "expo-router/stack";
import { Provider } from "react-redux";
import "@/global.css";

export default function Layout() {
   return (
      <Provider store={store}>
         <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="login" />
            <Stack.Screen name="profile" />
            <Stack.Screen name="create-post" />
            <Stack.Screen name="post/[id]" />
         </Stack>
      </Provider>
   );
}
