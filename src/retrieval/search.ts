import { embed } from "../embeddings/embed";
import { cosineSimilarity } from "../embeddings/cosine";
import type { VectorRecord } from "../types";

export async function search(
  query: string,
  vectorStore: VectorRecord[]
) {
  // STEP 1: Embed query
  const queryEmbedding = await embed(query);

  // STEP 2: Score all chunks
  const scoredResults = vectorStore.map((record) => {
    const score = cosineSimilarity(
      queryEmbedding,
      record.embedding
    );

    return {
      text: record.text,
      score,
    };
  });

  // STEP 3: Rank by score
  scoredResults.sort((a, b) => b.score - a.score);

  // STEP 4: Return top-k
  return scoredResults;
}