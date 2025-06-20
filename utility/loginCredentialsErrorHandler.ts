export const loginCredentialsStatusErrorHandler = (status: number): string => {

   switch(status) {
   case 500:
      return "Server error!";
   case 400:
      return "Please enter credentials!";
   case 401:
      return "Wrong username or password!";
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