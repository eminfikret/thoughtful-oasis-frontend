/** @type {import('tailwindcss').Config} */
module.exports = {
   content: [
      "./app/**/*.{ts,tsx}",
      "./components/**/*.{ts,tsx}",
      "./assets/icons/*.{ts,tsx}",
   ],
   presets: [require("nativewind/preset")],
   theme: {
      extend: {
         fontFamily: {
            vegur: ["Vegur-Regular"],
            "vegur-bold": ["Vegur-Bold"],
            "vegur-light": ["Vegur-Light"],
            "vegur-medium": ["Vegur-Medium"]
         },
         colors: {
            primary: {
               "100-tint": "#C0E6D5",
               "100": "#F4EDE4",
               "200": "#D6CFC4",
               "300": "#B3A999"
            },
            secondary: {
               "100": "#2FA1FF",
               "200": "#0063B4",
               "300": "#13436B"
            },
            falsey: "#CF6A6A",
            truthy: "#7FBF76"
         },
      },
   },
   plugins: [],
};
