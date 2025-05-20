import "@/assets/fonts/font.css";

import type { Preview } from "@storybook/react";
import "@/assets/fonts/font.css";

const preview: Preview = {
   parameters: {
      controls: {
         matchers: {
            color: /(background|color)$/i,
            date: /Date$/i,
         },
      },
      layout: "centered",
   },
};

export default preview;