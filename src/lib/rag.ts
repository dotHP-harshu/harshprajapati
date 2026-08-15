import OpenAI from "openai";
import { buildCorpus, type CorpusChunk } from "./portfolio-context";

export const EMBEDDING_MODEL =
  process.env.GROQ_EMBEDDING_MODEL || "nomic-embed-text-v1.5";

export interface RetrievedChunk {
  source: string;
  text: string;
  score: number;
}

function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

export async function retrieveRelevant(
  query: string,
  client: OpenAI,
  options: { topK?: number; minScore?: number } = {},
): Promise<RetrievedChunk[]> {
  const { topK = 5, minScore = 0.15 } = options;
  const corpus: CorpusChunk[] = buildCorpus();

  const inputs = [query, ...corpus.map((c) => c.text)];
  const res = await client.embeddings.create({
    model: EMBEDDING_MODEL,
    input: inputs,
    encoding_format: "float",
  });

  const vectors = res.data.map((d) => d.embedding as number[]);
  const queryVec = vectors[0];

  const results: RetrievedChunk[] = [];
  for (let i = 1; i < vectors.length; i++) {
    results.push({
      source: corpus[i - 1].source,
      text: corpus[i - 1].text,
      score: cosineSimilarity(queryVec, vectors[i]),
    });
  }

  results.sort((a, b) => b.score - a.score);
  return results.filter((r) => r.score >= minScore).slice(0, topK);
}
