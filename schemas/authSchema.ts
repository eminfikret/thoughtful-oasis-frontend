import { z } from "zod";
import { userSchema } from "@/schemas/userSchema";

export const authTokenValueSchema = z.string();
export const refreshTokenValueSchema = z.string();
export const authTokensSchema = z.object({
   token: authTokenValueSchema,
   refreshToken: refreshTokenValueSchema,
});
export type AuthTokens = z.infer<typeof authTokensSchema>;

export const loginRequestSchema = z.object({
   username: z.string(),
   password: z.string(),
});
export type LoginRequest = z.infer<typeof loginRequestSchema>;

export const loginResponseSchema = authTokensSchema.extend({
   user: userSchema,
});
export type LoginResponse = z.infer<typeof loginResponseSchema>;

export const registerRequestSchema = loginRequestSchema.extend({
   password: z.string(),
   password2: z.string(),
   email: z.string().email(),
   firstName: z.string().optional(),
   lastName: z.string().optional(),
});
export type RegisterRequest = z.infer<typeof registerRequestSchema>;

export const registerResponseSchema = userSchema;
export type RegisterResponse = z.infer<typeof registerResponseSchema>;

export const refreshTokenRequestSchema = z.object({
   refreshToken: refreshTokenValueSchema,
});
export type RefreshTokenRequest = z.infer<typeof refreshTokenRequestSchema>;

export const accessTokenResponseSchema = z.object({
   accessToken: authTokenValueSchema,
});
export type AccessTokenResponse = z.infer<typeof accessTokenResponseSchema>;

export const checkAvailabilityResponseSchema = z.object({
   emailExists: z.boolean(),
   usernameExists: z.boolean(),
});
export type CheckAvailabilityResponse = z.infer<typeof checkAvailabilityResponseSchema>;

export const checkAvailabilityRequestSchema = z.object({
   email: z.string(),
   username: z.string(),
});
export type CheckAvailabilityRequest = z.infer<typeof checkAvailabilityRequestSchema>;