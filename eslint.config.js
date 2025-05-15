const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const typescriptEslint = require("@typescript-eslint/eslint-plugin");

module.exports = defineConfig([
   expoConfig,
   {
      plugins: {
         "@typescript-eslint": typescriptEslint
      },
      ignores: ["dist/*"],
      rules: {
         // Quality
         "no-unused-vars": "off", // unused variables, allow ignored vars with _
         "@typescript-eslint/no-unused-vars": ["warn", {
            argsIgnorePattern: "\^_",
            varsIgnorePattern: "\^_"
         }], // unused variables, allow ignored vars with _
         "no-console": "warn", // :D
         "eqeqeq": ["error", "always"], // `===` instead of `==`, avoid type coercion issues
         // Style 
         "semi": ["error", "always"],
         "quotes": ["error", "double"],

         "indent": ["error", 3],
      },
      overrides: [
         {
            files: ["**/*.stories.@(js|jsx|ts|tsx)", ".storybook/**/*.[jt]s"],
            plugins: {
               storybook: require("eslint-plugin-storybook"),
            },
            extends: ["plugin:storybook/recommended"],
         },
      ],
   }
]);