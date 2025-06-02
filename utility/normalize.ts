export const normalize = (text: string): string => {
   return text
      .toLowerCase()
      .trim()
      .replace(/[.?!…]+$/, "");
};