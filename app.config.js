import 'dotenv/config';

export default ({ config }) => ({
    ...config,
    name: "thoughtful-oasis-frontend",
    slug: "oasisfe",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/images/icon.png",
    scheme: "myapp",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    ios: {
        supportsTablet: true,
    },
    android: {
        adaptiveIcon: {
            foregroundImage: "./assets/images/icon.png",
            backgroundColor: "#ffffff",
        },
        package: "com.saxion.thoughtfuloasis"
    },
    web: {
        bundler: "metro",
        output: "static",
        favicon: "./assets/images/icon.png"
    },
    plugins: [
        "expo-router",
        [
            "expo-splash-screen",
            {
                image: "./assets/images/icon.png",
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
