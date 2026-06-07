import type { Chunk } from "./types";

export function buildEmbeddingText(
  chunk: Chunk
) {
  return `
[${chunk.context}]

${chunk.text}
`.trim();
}