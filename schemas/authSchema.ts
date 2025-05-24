import z3 from "zod";
import { userSchema } from "@/schemas/userSchema";

export const authTokenValueSchema = z3.string();
export const refreshTokenValueSchema = z3.string();
export const authTokensSchema = z3.object({
   token: authTokenValueSchema,
   refreshToken: refreshTokenValueSchema,
});
export type AuthTokens = z3.infer<typeof authTokensSchema>;

export const loginRequestSchema = z3.object({
   username: z3.string(),
   password: z3.string(),
});
export type LoginRequest = z3.infer<typeof loginRequestSchema>;

export const loginResponseSchema = authTokensSchema.extend({
   user: userSchema,
});
export type LoginResponse = z3.infer<typeof loginResponseSchema>;

export const registerRequestSchema = loginRequestSchema.extend({
   password: z3.string(),
   password2: z3.string(),
   email: z3.string().email(),
   firstName: z3.string().optional(),
   lastName: z3.string().optional(),
});
export type RegisterRequest = z3.infer<typeof registerRequestSchema>;

export const registerResponseSchema = userSchema;
export type RegisterResponse = z3.infer<typeof registerResponseSchema>;

export const refreshTokenRequestSchema = z3.object({
   refreshToken: refreshTokenValueSchema,
});
export type RefreshTokenRequest = z3.infer<typeof refreshTokenRequestSchema>;

export const accessTokenResponseSchema = z3.object({
   accessToken: authTokenValueSchema,
});
export type AccessTokenResponse = z3.infer<typeof accessTokenResponseSchema>;

export const checkAvailabilityResponseSchema = z3.object({
   emailExists: z3.boolean(),
   usernameExists: z3.boolean(),
});
export type CheckAvailabilityResponse = z3.infer<typeof checkAvailabilityResponseSchema>;

export const checkAvailabilityRequestSchema = z3.object({
   email: z3.string(),
   username: z3.string(),
});
export type CheckAvailabilityRequest = z3.infer<typeof checkAvailabilityRequestSchema>;