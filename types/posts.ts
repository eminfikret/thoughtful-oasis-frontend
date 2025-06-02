export type PostDto = {
    id: number,
    title: string,
    content: string
    channelId: number,
    authorId: number,
    createdAt: string,
    updatedAt: string,
    votes: {
        upvotes: number,
        downvotes: number,
        score: number
    },
    claims: AnalysisDto[]
}

export type AnalysisDto = {
    claim: ClaimDto,
    factCheck: FactCheckDto
}

export type ClaimDto = {
    id: number,
    extractedClaim: string,
    sourceType: string,
    createdAt: string,
    claimIndex: number
}

export type FactCheckDto = {
    id: number,
    verdict: "contradicted" | "not found" | "supported",
    summary: string,
    createdAt: string,
    sources: SourceDto[]
}

export type SourceDto = {
    id: number,
    url: string,
    title: string,
    description: string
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