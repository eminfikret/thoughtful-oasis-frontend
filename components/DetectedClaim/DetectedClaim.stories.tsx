import type { Meta, StoryObj } from "@storybook/react";
import { DetectedClaim } from "./DetectedClaim";

const meta: Meta<typeof DetectedClaim> = {
   title: "Components/DetectedClaim",
   component: DetectedClaim,
};

export default meta;
type Story = StoryObj<typeof DetectedClaim>;

const Inherit: Story = {
   decorators: [
      (Story) => (
         <div style={{
            display: "flex",
            flex: "1 1 0%",
            width: "300px",
         }}>
            <Story />
         </div>
      ),
   ]
};

export const Default: Story = {
   ...Inherit,
   args: {
      enumeration: 1,
      content: "Ducks have waterproof feathers! A special gland near their tails produces oil, which they spread over their feathers when preening. This natural raincoat keeps them dry while they dabble, dive, and splash around.",
      verdict: "supported",
      sources: [
         {
            title: "Study on ducks",
            url: "http://quack.com",
            date: "20/05/2025"
         },
         {
            title: "Aves, from back then to now",
            url: "http://aves.com",
            date: "20/05/2025"
         },
      ],
   },
};
