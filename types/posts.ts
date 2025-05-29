export type PostDto = {
    id: number,
    name: string,
    description: string,
    slug: string,
    owner_id: number,
    numb_of_subscribers: number,
    created_at: string,
    updated_at: string
}

export type PostResponse = {
    count: number,
    results: PostDto[]
}

export type PostShort = { // For global search previewsw
    title: string,
    date: Date,
    channel: string
}

export type Post = {
    id: number,
    title: string,
    date: Date,
    channel: {
        id: string
        name: string,
    },
    user: {
        id: string
        username: string,
    },
    upvotes: number,
    downvotes: number,
    isUpvote: boolean,
    isDownvote: boolean,
    content: { text: string } | { link: { text: string, id: string } }[]
}