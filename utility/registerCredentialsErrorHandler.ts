export const registrationCredentialsStatusErrorHandler = (err: Error): string => {

   switch(parseInt((err as Error).message.replace(/\D/g, ""), 10)) {
   case 500:
      return "Server error!";
   case 400:
      return "Please enter valid credentials!";
   case 401:
      return "Invalid credentials!";
   case 403:
      return "You do not have permission!";
   default:
      return "Error!";
   }

};

export const registrationCredentialsErrorCheckHandler = (
   firstName: string,
   lastName: string,
   username: string,
   password: string,
   password2: string,
   email: string) => {

   if (firstName.length === 0) {
      return "Enter first name!";
   } if (lastName.length === 0) {
      return "Enter last name!";
   } if (username.length === 0) {
      return "Enter username!";
   } if (password.length === 0) {
      return "Enter password!";
   } if (password !== password2) {
      return "Passwords do not match!";
   } if (email.length === 0) {
      return "Enter email!";
   } if (!email.includes("@")){
      return "Please enter a valid email!";
   }

   return null;

};