import { Stack } from "expo-router";
import { useAuthUser } from "@/hooks/auth/useAuthUser";

export default function ProtectedLayout() {
   const user = useAuthUser();
   if (!user) return null;

   return (
      <Stack
         screenOptions={{
            headerShown: false,
            animation: "default",
         }}
      />
   );
}
