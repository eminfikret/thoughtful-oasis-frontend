import "dotenv/config";

const isPreview = process.env.EAS_BUILD_PROFILE === "preview";

export default ({ config }) => ({
   ...config,
   name: isPreview ? "Thoughtful Oasis (Preview)" : "Thoughtful Oasis",
   slug: "thoughtful-oasis",
   version: "1.0.0",
   orientation: "portrait",
   icon: "./assets/images/logo_short.png",
   scheme: "myapp",
   userInterfaceStyle: "automatic",
   newArchEnabled: true,
   owner: "aad-thoughtful-oasis",
   ios: {
      supportsTablet: true,
      bundleIdentifier: isPreview
         ? "com.saxion.thoughtfuloasis.preview"
         : "com.saxion.thoughtfuloasis",
      // Our backend does not run on HTTPS,
      // so we need to allow insecure HTTP connections for iOS
      infoPlist: isPreview
         ? {
            NSAppTransportSecurity: {
               NSAllowsArbitraryLoads: true,
            },
         }
         : undefined,
   },
   android: {
      adaptiveIcon: {
         foregroundImage: "./assets/images/logo_short.png",
         backgroundColor: "#ffffff",
      },
      softwareKeyboardLayoutMode: "pan",
      package: isPreview
         ? "com.saxion.thoughtfuloasis.preview"
         : "com.saxion.thoughtfuloasis",
   },
   web: {
      bundler: "metro",
      output: "static",
      favicon: "./assets/images/logo_short.png"
   },
   plugins: [
      "expo-router",
      [
         "expo-font",
         {
            "fonts": [
               "./assets/fonts/Vegur-Bold.otf",
               "./assets/fonts/Vegur-Light.otf",
               "./assets/fonts/Vegur-Medium.otf",
               "./assets/fonts/Vegur-Regular.otf",
            ],
         }
      ], [
         "expo-splash-screen",
         {
            image: "./assets/images/logo_short.png",
            imageWidth: 200,
            resizeMode: "contain",
            backgroundColor: "#ffffff"
         }
      ],
   ],
   experiments: {
      typedRoutes: true
   },
   extra: {
      API_URL: process.env.API_URL || "http://localhost:8000",
      eas: {
         projectId: "b4210a6b-d381-4985-a5cb-340f9505c0b9"
      }
   }
});
