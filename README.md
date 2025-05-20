# Thoughtful Oasis Fact Checking Forum

This project is the frontend client for the Thoughtful Oasis fact checking forum.

### Dependencies

To run the application you would require
- Node.js
- Java Development Kit
- Android Studio if using an Android Emulator
- XCode if using an iOS emulator  

### How to run for development

Install all dependencies by running `npm i` or `yarn i`

Expo supports running the application both on an _emulator_ or on a _simulator_. For an emulator, just launch the emulator of your choice before starting the app. As a prerequisite for a simulator, install **Expo GO** on your physical device from **Play Market** or **App Store** before proceeding to the next step.

Create `.env` file in the root of the project and add EXPO_PUBLIC_API_BASE_URL as in `.example.env`.

You can run the app using the `start` script with `npm run start` or `yarn run start` or run directly suing the Expo CLI with `npx expo run` to start the development server. From there you can choose to use a _simulator_ or an _emulator_. The Expo cli will describe the steps to access the app once the server is started.
