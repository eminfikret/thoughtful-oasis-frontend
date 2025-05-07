import { Redirect } from "expo-router";
import { useFonts } from "expo-font";

export default function Index() {
   // TODO: potentially something to show while the fonts are loading. . .  Its lightning quick though
   // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
   const [fontsLoaded] = useFonts({ 
      "Vegur-Regular": require("@/assets/fonts/Vegur-Regular.otf"),
      "Vegur-Light": require("@/assets/fonts/Vegur-Light.otf"),
      "Vegur-Medium": require("@/assets/fonts/Vegur-Medium.otf"),
      "Vegur-Bold": require("@/assets/fonts/Vegur-Bold.otf")
   });

   return <Redirect href="/page" />;
}