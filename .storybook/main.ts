import type { StorybookConfig } from "@storybook/react-native-web-vite";

const config: StorybookConfig = {
   "stories": [
      "../components/**/*.mdx",
      "../components/**/*.stories.@(js|jsx|mjs|ts|tsx)"
   ],
   "addons": [
      "@storybook/addon-essentials",
      "@storybook/addon-onboarding",
      "@chromatic-com/storybook",
      "@storybook/experimental-addon-test",
      "@storybook/addon-styling-webpack"
   ],
   "framework": {
      "name": "@storybook/react-native-web-vite",
      "options": {}
   },
};
export default config;