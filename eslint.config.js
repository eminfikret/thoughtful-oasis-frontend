const { defineConfig } = require("eslint/config");

const expo = require("eslint-config-expo/flat");
const typescript = require("@typescript-eslint/eslint-plugin");
const storybook = require("eslint-plugin-storybook");

module.exports = defineConfig([
   ...storybook.configs["flat/recommended"],
   expo,
   {
      plugins: {
         "@typescript-eslint": typescript
      },
      ignores: ["dist/*", "!.storybook"],
      rules: {
         // Quality
         "no-unused-vars": "off", // unused variables, allow ignored vars with _
         "@typescript-eslint/no-unused-vars": ["warn", {
            argsIgnorePattern: "\^_",
            varsIgnorePattern: "\^_"
         }], // unused variables, allow ignored vars with _
         "no-console": ["warn", { "allow": ["warn", "error"] }], // :D
         "eqeqeq": ["error", "always"], // `===` instead of `==`, avoid type coercion issues
         // Style 
         "semi": ["error", "always"],
         "quotes": ["error", "double"],

         "indent": ["error", 3],
      },
   },
]);