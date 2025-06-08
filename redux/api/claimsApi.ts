import {HttpMethod} from "@/constants/http";
import {api} from "./api";
import {camelize} from "@/utility/camelize";
import {decamelize} from "@/utility/decamelize";
import {AnalyseClaim, AnalyseClaimResponse,} from "@/schemas/claimSchema";

export const claimsApi = api.injectEndpoints ({
   endpoints: (builder) => ({
      analyseClaim: builder.mutation<AnalyseClaimResponse, AnalyseClaim>({
         query: (body) => ({
            url: "/claims/analyse/",
            method: HttpMethod.POST,
            body: decamelize<AnalyseClaim>(body),
         }),
         transformResponse: (res) => {
            console.log(camelize<AnalyseClaimResponse>(res).results);
            return camelize<AnalyseClaimResponse>(res);
         },
      })
   })
})

export const {
   useAnalyseClaimMutation,
} = claimsApi;