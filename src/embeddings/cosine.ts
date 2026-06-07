export function cosineSimilarity(a: number[], b: number[]) {
  let dot_prod = 0;
  let normA = 0;
  let normB = 0;

  if (a.length === 0 || b.length === 0) {
    throw new Error("Vectors cannot be empty");
  }
  if (a.length !== b.length) {
    throw new Error("Vectors must have same dimensions");
  }

  for (let i = 0; i < a.length; i++) {
    
    const valueA = a[i]!;
    const valueB = b[i]!;
    
    dot_prod += valueA * valueB;
    normA += valueA * valueA;
    normB += valueB * valueB;

  }
  

  const angle = dot_prod / (Math.sqrt(normA) * Math.sqrt(normB));
  
  return angle;
}
