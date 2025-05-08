const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
   expoConfig,
   {
      ignores: ["dist/*"],
      rules: {
         // Quality
         "no-unused-vars": ["warn", { argsIgnorePattern: "\^_" }], // unused variables, allow ignored vars with _
         "no-console": "warn", // :D
         "eqeqeq": ["error", "always"], // `===` instead of `==`, avoid type coercion issues

         // Style 
         "semi": ["error", "always"],
         "quotes": ["error", "double"],
         "indent": ["error", 3],
      }
   }
]);
