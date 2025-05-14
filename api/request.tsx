import {Platform} from "react-native";
const API_BASE_URL = process.env.API_BASE_URL;

interface RequestOptions {
  endpoint: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  data?: object;
  headers?: { [key: string]: string };
  baseURL?: string;
}

const request = async (options: RequestOptions) => {
   const { endpoint, method, data, headers = {}, baseURL } = options;

   const defaultBaseURL = API_BASE_URL || (Platform.OS === "ios" ? "http://localhost:8000" : "http://10.0.2.2:8000");
   const apiURL = baseURL ? `${baseURL}${endpoint}` : `${defaultBaseURL}${endpoint}`;

   const requestHeaders = {
      "Content-Type": "application/json",
      ...headers,
   };

   const requestBody = data ? JSON.stringify(data) : undefined;

   try {
      const response = await fetch(apiURL, {
         method,
         headers: requestHeaders,
         body: requestBody,
      });

      if (!response.ok) {
         let errorMessage = `HTTP error! status: ${response.status}`;
         try {
            const errorData = await response.json();
            if (errorData && errorData.message) {
               errorMessage += ` - ${errorData.message}`;
            }
         } catch (jsonError) {
            console.error("Error parsing JSON error response", jsonError);
         }
         throw new Error(errorMessage);
      }

      return await response.json();
   } catch (error: any) {
      throw error;
   }
};

export default request;