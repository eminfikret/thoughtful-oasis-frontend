import { Redirect } from "expo-router";
import { useFonts } from "expo-font";
import LogoSplashScreen from "@/components/LogoSplashScreen";
import { AppRoute } from "@/constants/routes";

export default function Index() {
   const [_fontsLoaded] = useFonts({
      "Vegur-Regular": require("@/assets/fonts/Vegur-Regular.otf"),
      "Vegur-Light": require("@/assets/fonts/Vegur-Light.otf"),
      "Vegur-Medium": require("@/assets/fonts/Vegur-Medium.otf"),
      "Vegur-Bold": require("@/assets/fonts/Vegur-Bold.otf")
   });
   if (!_fontsLoaded) {
      return <LogoSplashScreen />;
   }
   return <Redirect href={AppRoute.Login} />;
}