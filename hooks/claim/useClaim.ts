import {useAnalyseClaimMutation} from "@/redux/api/claimsApi";
import {AnalyseClaim} from "@/schemas/claimSchema";


export const useClaimAnalyse = () => {
   const [claim, analysedClaims] = useAnalyseClaimMutation();

   const handleAnalyse = async ({
                                   text
                                }: AnalyseClaim) => {
      await claim({
         text,
      }).unwrap()
   }

   return {
      handleAnalyse,
      ...analysedClaims
   };
};