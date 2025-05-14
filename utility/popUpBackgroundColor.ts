export const getBackgroundColor = (type: string) => {
   switch (type) {
   case "success":
      return "rgba(56, 189, 248, 0.9)";
   case "error":
      return "rgba(248, 113, 113, 0.9)";
   case "info":
      return "rgba(96, 165, 250, 0.9)";
   case "warning":
      return "rgba(252, 211, 77, 0.9)";
   default:
      return "rgba(96, 165, 250, 0.9)";
   }
};