import { HttpMethod } from "@/constants/http";
import { api } from "./api";
import { camelize } from "@/utility/camelize";
import { decamelize } from "@/utility/decamelize";
import { ListPayload } from "@/utility/listPlayload";
import {
   AnalyseClaim,
   AnalyseClaimResponse,
   AnalyseClaimResponseSchema,
} from "@/schemas/claimSchema";

export const claimsApi = api.injectEndpoints ({
   endpoints: (builder) => ({
      analyseClaim: builder.mutation<AnalyseClaimResponse, AnalyseClaim>({
         query: (body) => ({
            url: "/claims/analyse/",
            method: HttpMethod.POST,
            body: decamelize<AnalyseClaim>(body),
         }),
         transformResponse: (res) => {
            const camelized = camelize<AnalyseClaimResponse>(res);
            return AnalyseClaimResponseSchema.parse(camelized);
         },
      })
   })
})

export const {
   useAnalyseClaimMutation,
} = claimsApi;