import z3 from "zod";

import { UserSchema } from "@/schemas/userSchema";

export const AuthTokenValueSchema = z3.string();
export const RefreshTokenValueSchema = z3.string();

export const AuthTokensSchema = z3.object({
   token: AuthTokenValueSchema,
   refreshToken: RefreshTokenValueSchema,
});
export type AuthTokens = z3.infer<typeof AuthTokensSchema>;

export const LoginRequestSchema = z3.object({
   username: z3.string(),
   password: z3.string(),
});
export type LoginRequest = z3.infer<typeof LoginRequestSchema>;

export const LoginResponseSchema = AuthTokensSchema.extend({
   user: UserSchema,
});
export type LoginResponse = z3.infer<typeof LoginResponseSchema>;

export const RegisterRequestSchema = LoginRequestSchema.extend({
   password: z3.string(),
   password2: z3.string(),
   email: z3.string().email(),
   firstName: z3.string().optional(),
   lastName: z3.string().optional(),
});
export type RegisterRequest = z3.infer<typeof RegisterRequestSchema>;

export const RegisterResponseSchema = UserSchema;
export type RegisterResponse = z3.infer<typeof RegisterResponseSchema>;

export const RefreshTokenRequestSchema = z3.object({
   refreshToken: RefreshTokenValueSchema,
});
export type RefreshTokenRequest = z3.infer<typeof RefreshTokenRequestSchema>;

export const AccessTokenResponseSchema = z3.object({
   accessToken: AuthTokenValueSchema,
});
export type AccessTokenResponse = z3.infer<typeof AccessTokenResponseSchema>;

export const CheckAvailabilityResponseSchema = z3.object({
   emailExists: z3.boolean(),
   usernameExists: z3.boolean(),
});
export type CheckAvailabilityResponse = z3.infer<typeof CheckAvailabilityResponseSchema>;

export const CheckAvailabilityRequestSchema = z3.object({
   email: z3.string(),
   username: z3.string(),
});
export type CheckAvailabilityRequest = z3.infer<typeof CheckAvailabilityRequestSchema>;