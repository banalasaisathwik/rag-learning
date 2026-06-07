export const text = `
Kafka is a distributed event streaming platform.

Kafka persists messages to disk.

This allows systems to recover after failure.

Kafka is widely used in low latency systems.

Redis is an in-memory database.

Redis is optimized for fast reads and writes.
`;

function bruteForceChunk(
  text: string,
  maxChunkSize: number
) {
  const chunks = [];

  for (
    let i = 0;
    i < text.length;
    i += maxChunkSize
  ) {
    chunks.push(
      text.slice(i, i + maxChunkSize)
    );
  }

  return chunks;
}

export function recursiveChunk(
  text: string,
  maxChunkSize: number,
  separators = ["\n\n", "\n", ". ", " ", ""]
): string[] {

  const separator = separators[0];

  if (!separator) {
    return bruteForceChunk(text, maxChunkSize);
  }

  const pieces = text.split(separator);

  let chunks: string[] = [];
  let current = "";

  for (const piece of pieces) {

    const candidate =
      current.length === 0
        ? piece
        : current + separator + piece;

    if (candidate.length <= maxChunkSize) {
      current = candidate;
    } else {

      if (current.length > 0) {
        chunks.push(current);
      }

      if (piece.length > maxChunkSize) {

        const smallerChunks =
          recursiveChunk(
            piece,
            maxChunkSize,
            separators.slice(1)
          );

        chunks.push(...smallerChunks);

        current = "";
      } else {
        current = piece;
      }
    }
  }

  if (current.length > 0) {
    chunks.push(current);
  }

  return chunks;
}
export const chunks = recursiveChunk(text,80);

// for (const chuck of chunks){
//   console.log(chuck);
// }
