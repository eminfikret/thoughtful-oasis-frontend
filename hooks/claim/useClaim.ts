import {useAnalyseClaimMutation} from "@/redux/api/claimsApi";
import {AnalyseClaim} from "@/schemas/claimSchema";


export const useClaimAnalyse = () => {
   const [analyseClaim, state] = useAnalyseClaimMutation();

   const handleAnalyse = async ({
                                   text
                                }: AnalyseClaim) => {
      return await analyseClaim({
         text,
      }).unwrap()
   }

   return {
      handleAnalyse,
      ...state
   };
};