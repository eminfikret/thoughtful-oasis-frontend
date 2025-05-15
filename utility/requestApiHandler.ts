import {Platform} from "react-native";

interface RequestOptions {
  endpoint: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  data?: object;
  headers?: { [key: string]: string };
  baseURL?: string;
}

const requestApiHandler = async (options: RequestOptions) => {
   const { endpoint, method, data, headers = {}, baseURL } = options;
   const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;
   const defaultBaseURL = API_BASE_URL || (Platform.OS === "ios" ? "http://localhost:8000" : "http://10.0.2.2:8000");
   const apiURL = baseURL ? `${baseURL}${endpoint}` : `${defaultBaseURL}${endpoint}`;
   console.log(API_BASE_URL)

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

      if (!(response.ok || response.status === 204 || response.status === 201)) {
         let errorMessage = `${response.status}`;

         throw new Error(errorMessage);
      }

      return await response.json();
   } catch (error: any) {
      throw error;
   }
};

export default requestApiHandler;