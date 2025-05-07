import 'dotenv/config';

export default ({ config }) => ({
    ...config,
    name: "thoughtful-oasis-frontend",
    slug: "oasisfe",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/images/logo_short.png",
    scheme: "myapp",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    ios: {
        supportsTablet: true,
    },
    android: {
        adaptiveIcon: {
            foregroundImage: "./assets/images/logo_short.png",
            backgroundColor: "#ffffff",
        },
        package: "com.saxion.thoughtfuloasis"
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
        // TODO: Set up env variables for remote resources 
        // like API_URL: process.env.API_URL
    }
});
