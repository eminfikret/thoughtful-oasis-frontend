export const loginCredentialsStatusErrorHandler = (err: Error): string => {

   switch(parseInt((err as Error).message.replace(/\D/g, ""), 10)) {
   case 500:
      return "Server error!";
   case 400:
      return "Please enter credentials!";
   case 401:
      return "Wrong email or password!";
   case 403:
      return "You do not have permission!";
   default:
      return "Error!";
   }

};

export const loginCredentialsCheckErrorHandler = (
   username: string,
   password: string) => {

   if (username.length === 0) {
      return "Enter username!";
   }
   if (password.length === 0) {
      return "Enter password!";
   }

   return null;
};