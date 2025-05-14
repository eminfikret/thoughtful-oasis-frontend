export const loginCredentialsErrorMessageHandler = (err: Error): string => {
  console.log(err);

  switch(parseInt((err as Error).message.replace(/\D/g, ''), 10)) {
    case 500:
      return "Server error!";
    case 400:
      return "Please enter credentials!";
    case 401:
      return "Invalid credentials!";
    case 403:
      return "You do not have permission!";
    default:
      return "Error!";
  }

}