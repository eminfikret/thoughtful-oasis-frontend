import {User} from "@/types/users";

// Autorization API Types

export type AuthToken = string;
export type RefreshToken = string;

export interface AuthTokens {
    token: AuthToken;
    refreshToken: RefreshToken;
}

export interface AccessTokenResponse  {
    accessToken: AuthToken;
}
export interface RefreshTokenDto  {
    refreshToken: RefreshToken;
}

export interface LoginResponse extends AuthTokens {
    user: User;
}
export interface LoginRequestDto {
    username: string;
    password: string;
}

export type RegisterResponse = User;
export interface RegisterRequestDto {
    username: string;
    password: string;
    password2: string;
    email: string;
    firstName?: string;
    lastName?: string;
}

export interface CheckAvailabilityResponse {
    emailExists: boolean;
    usernameExists: boolean;
}
