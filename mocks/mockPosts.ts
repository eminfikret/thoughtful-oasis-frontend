import z3 from "zod";

import { camelize } from "@/utility/camelize";
import { Post, PostResponseSchema } from "@/schemas/postSchema";

const RAW_POSTS = [
   {
      id: 1,
      title: "Gaming and Cancer",
      content: "gaming causes cancer.",
      channel: {
         id: 2,
         name: "!Biology"
      },
      author: {
         id: 1,
         username: "jakepark"
      },
      votes: {
         voted: false,
         upvotes: 0,
         downvotes: 0,
         score: 0

      },
      claims: [
         {
            claim: {
               id: 12,
               extracted_claim: "Gaming causes cancer.",
               source_type: "post",
               created_at: "2025-05-31T15:59:42.787978Z",
               claim_index: 1
            },
            fact_check: {
               id: 12,
               verdict: "contradicted",
               summary: "The available evidence suggests the opposite of the claim. The evidence includes articles and studies detailing how video games are being used to help people with cancer, such as the game \"That Dragon, Cancer\" and the \"Re-Mission\" game which \"lets you blast cancer cells”.",
               created_at: "2025-05-31T15:59:48.023658Z",
               sources: [
                  {
                     id: 34,
                     url: "https://en.wikipedia.org/wiki/Christian%20video%20game",
                     title: "Christian video game",
                     description:
                         "The 2014 game That Dragon, Cancer was critically acclaimed as an example of video games as an art form..."
                  },
                  {
                     id: 35,
                     url: "https://en.wikipedia.org/wiki/Hopelab",
                     title: "Hopelab",
                     description: "\"Game developers use entertainment to boost cancer therapy” New Scientist (April 2, 2014)..."
                  },
                  {
                     id: 36,
                     url: "https://en.wikipedia.org/wiki/Re-Mission",
                     title: "Re-Mission",
                     description: "Re-Mission: game sequel lets you blast cancer cells, USA Today (September 19, 2013)..."
                  }
               ]
            }
         }
      ],
      created_at: "2025-05-31T15:59:42.255010Z",
      updated_at: "2025-05-31T15:59:42.255022Z"
   },
   {
      id: 2,
      title: "Earth is Flat?",
      content: "Some say the earth is flat.",
      channel: {
         id: 3,
         name: "!Astronomy"
      },
      author: {
         id: 3,
         username: "bobsmith"
      },
      votes: {
         voted: false,
         upvotes: 5,
         downvotes: 10,
         score: -5
      },
      user_vote: "downvote",
      claims: [
         {
            claim: {
               id: 21,
               extracted_claim: "The earth is flat.",
               source_type: "post",
               created_at: "2025-05-30T10:00:00.000Z",
               claim_index: 1
            },
            fact_check: {
               id: 21,
               verdict: "contradicted",
               summary: "Scientific evidence including satellite images and circumnavigation proves Earth is spherical.",
               created_at: "2025-05-30T10:01:00.000Z",
               sources: [
                  {
                     id: 40,
                     url: "https://www.nasa.gov/earth",
                     title: "NASA Earth Imagery",
                     description: "Provides real-time images and data on Earth's shape and structure from orbit."
                  }
               ]
            }
         }
      ],
      created_at: "2025-05-30T09:59:59.000Z",
      updated_at: "2025-05-30T09:59:59.000Z"
   },
   {
      id: 3,
      title: "Coffee Causes Blindness",
      content: "Does coffee really lead to blindness?",
      channel: {
         id: 4,
         name: "!Health"
      },
      author: {
         id: 4,
         username: "alicewonder"
      },
      votes: {
         voted: false,
         upvotes: 7,
         downvotes: 3,
         score: 4
      },
      user_vote: "upvote",
      claims: [
         {
            claim: {
               id: 31,
               extracted_claim: "Coffee causes blindness.",
               source_type: "post",
               created_at: "2025-05-28T12:00:00.000Z",
               claim_index: 1
            },
            fact_check: {
               id: 31,
               verdict: "not_found",
               summary: "No credible studies or evidence were found that support this claim.",
               created_at: "2025-05-28T12:01:00.000Z",
               sources: []
            }
         }
      ],
      created_at: "2025-05-28T11:59:59.000Z",
      updated_at: "2025-05-28T11:59:59.000Z"
   },
   {
      id: 4,
      title: "Moon Landing was Real",
      content: "The moon landing in 1969 was a historic achievement by NASA.",
      channel: {
         id: 5,
         name: "!Space"
      },
      author: {
         id: 5,
         username: "spacedude"
      },
      votes: {
         voted: false,
         upvotes: 20,
         downvotes: 0,
         score: 20
      },
      user_vote: undefined,
      claims: [],
      created_at: "2025-05-25T10:30:00.000Z",
      updated_at: "2025-05-25T10:30:00.000Z"
   }
];

export const typedMockPosts = z3.array(PostResponseSchema).parse(
   camelize<Post[]>(RAW_POSTS)
);