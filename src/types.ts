export interface VectorRecord {
  text: string;
  embedding: number[];
}

export interface Chunk {
  text: string;
  context: string;
}