import OpenAI from "openai";

export const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

export async function embed(text: string) {
  const response = await client.embeddings.create({
    model: "gemini-embedding-2",
    input: text,
  });


    return response.data[0].embedding;
}
