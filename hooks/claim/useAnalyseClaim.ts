import { useState, useEffect, useRef } from "react";
import { useAnalyseClaimMutation } from "@/redux/api/claimsApi";

export function useAnalyseClaim(text: string | undefined, title?: string, debounceDelay: number = 0, skip = false) {
   const [
      analyseClaimTrigger,
      {
         data: analysedClaims,
         isLoading: isAnalysing,
         isSuccess: isAnalysisSuccess,
         isError: isAnalysisError,
         error: analyseError,
         reset: resetAnalysisState
      }
   ] = useAnalyseClaimMutation();

   const [lastAnalysedText, setLastAnalysedText] = useState("");
   const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

   useEffect(() => {
      const trimmedText = text?.trim() || "";

      if (skip || (!trimmedText || trimmedText === lastAnalysedText.trim())) {
         return;
      }

      if (debounceRef.current) {
         clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(async () => {
         if (trimmedText) {
            try {
               await analyseClaimTrigger({ text: `POST TITLE: ${title || ""}\nPOST DESCRIPTION: ${trimmedText}` }).unwrap();
               setLastAnalysedText(trimmedText);
            } catch (err) {
               console.error("Error during debounced claim analysis:", err);
            }
         }
      }, debounceDelay);

      return () => {
         if (debounceRef.current) {
            clearTimeout(debounceRef.current);
         }
      };
   }, [text, debounceDelay, analyseClaimTrigger, lastAnalysedText, skip]);

   return {
      analysedClaims,
      isAnalysing,
      isAnalysisSuccess,
      isAnalysisError,
      analyseError,
      resetAnalysisState
   };
}