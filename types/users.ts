export type UserId = number;

export interface User {
    id: UserId;
    username: string;
    email: string;
    firstName?: string;
    lastName?: string;
    profile?: Profile;
    dateJoined: Date;
    isActive: boolean;
}

export interface Profile {
    bio?: string;
    profilePicture?: string;
    website?: string;
    reputation: number;
    createdAt: Date;
    updatedAt: Date;
}