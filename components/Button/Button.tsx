import React from "react";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";
import { tv } from "tailwind-variants";
import tw from "@/utility/tw";

type ButtonProps = TouchableOpacityProps & {
   variant?: "primary" | "secondary";
   size?: "small" | "medium" | "large";
};

const button = tv({
   base: "flex-row items-center justify-center rounded-full font-semibold bg-secondary-300 text-primary-100 gap-2",
   variants: {
      variant: {
         primary: "shadow-md",
         secondary: "bg-secondary-200",
      },
      size: {
         small: "px-3 py-1 text-sm",
         medium: "px-4 py-2 text-base",
         large: "px-8 py-3 text-lg",
      },
      disabled: {
         true: "opacity-50",
         false: "",
      },
   },
   defaultVariants: {
      variant: "primary",
      size: "medium",
      disabled: false,
   },
});

export const Button = ({
   variant,
   size,
   disabled = false,
   style,
   children,
   ...props
}: ButtonProps) => {
   return (
      <TouchableOpacity
         style={[tw.style(button({ variant, size, disabled })), style]}
         disabled={disabled}
         {...props}
      >
         {children}
      </TouchableOpacity>
   );
};