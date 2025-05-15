import requestApiHandler from "@/utility/requestApiHandler";
import {saveToken} from "@/redux/slices/tokenSlice";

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

export const stepOneErrorHandler = async (
  firstName: string,
  lastName: string,
  setError: (msg: string | null) => void,
  setStep: (step: number) => void
) => {
   setError(null);
   await new Promise(resolve => setTimeout(resolve, 0));

   if (!firstName.trim()) {
      setError("Enter first name!");
      return;
   }
   if (!lastName.trim()) {
      setError("Enter last name!");
      return;
   }

   setError(null);
   setStep(2);
};

export const stepTwoErrorHandler = async (
  username: string,
  email: string,
  setError: (msg: string | null) => void,
  setStep: (step: number) => void
) => {
   setError(null);
   await new Promise(resolve => setTimeout(resolve, 0));

   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

   if (!username.trim()) {
      setError("Enter username!");
      return;
   }
   if (!email.trim()) {
      setError("Enter email!");
      return;
   }
   if (!emailRegex.test(email)) {
      setError("Please enter a valid email!");
      return;
   }

   setError(null);
   setStep(3);
};

export const stepThreeErrorHandler = async (
  password: string,
  password2: string,
  username: string,
  email: string,
  setError: (msg: string | null) => void,
  handleRegister: () => void
) => {
   setError(null);
   await new Promise(resolve => setTimeout(resolve, 0));
   if (!password) {
      setError("Enter password!");
      return;
   }

   if (password !== password2) {
      setError("Passwords do not match!");
      return;
   }

   const lowerPassword = password.toLowerCase();
   if (
     username && lowerPassword.includes(username.toLowerCase()) ||
     email && lowerPassword.includes(email.toLowerCase())
   ) {
      setError("Password is too similar to username or email!");
      return;
   }

   if (password.length < 8) {
      setError("Password must be at least 8 characters long!");
      return;
   }

   const commonPasswords = [
      "password",
      "12345678",
      "qwerty",
      "abc123",
      "111111",
      "123123",
      "password1",
      "1234abcd"
   ];
   if (commonPasswords.includes(lowerPassword)) {
      setError("Password is too common!");
      return;
   }

   if (/^\d+$/.test(password)) {
      setError("Password cannot be numeric!");
      return;
   }

   setError(null);
   handleRegister();
};
