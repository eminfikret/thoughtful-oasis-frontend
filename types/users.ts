export type UserId = number;

export type UserShort = { // For global search previews
    id: UserId,
    username: string
    firstName: string;
    lastName: string;
}

export type User = {
    id: UserId;
    username: string;
    email: string;
    firstName?: string;
    lastName?: string;
    profile?: Profile;
    dateJoined: Date;
    isActive: boolean;
}

export type Profile = {
    bio?: string;
    profilePicture?: string;
    website?: string;
    reputation: number;
    createdAt: Date;
    updatedAt: Date;
}
