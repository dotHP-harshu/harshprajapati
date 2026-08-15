import { VoyageAIClient } from "voyageai";
import vectorIndexJson from "../data/vector-index.json";

export const VOYAGE_MODEL = process.env.VOYAGE_MODEL || "voyage-4";

export interface IndexChunk {
  id: string;
  source: string;
  text: string;
  embedding: number[];
}

export interface VectorIndex {
  model: string;
  chunks: IndexChunk[];
}

export interface RetrievedChunk {
  source: string;
  text: string;
  score: number;
}

const vectorIndex = vectorIndexJson as VectorIndex;

let client: VoyageAIClient | null = null;
export function getVoyageClient(): VoyageAIClient {
  if (!client) {
    client = new VoyageAIClient({ apiKey: process.env.VOYAGE_API_KEY });
  }
  return client;
}

export function loadIndex(): VectorIndex {
  return vectorIndex;
}

export async function embedQuery(query: string): Promise<number[]> {
  const res = await getVoyageClient().embed({
    input: query,
    model: VOYAGE_MODEL,
    inputType: "query",
  });
  const embedding = res.data?.[0]?.embedding;
  if (!embedding) {
    throw new Error("Voyage returned no embedding for the query.");
  }
  return embedding as number[];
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
  options: { topK?: number; minScore?: number } = {},
): Promise<RetrievedChunk[]> {
  const { topK = 5, minScore = 0.15 } = options;
  const { chunks } = loadIndex();
  if (chunks.length === 0) return [];

  const queryVec = await embedQuery(query);

  const results: RetrievedChunk[] = chunks.map((c) => ({
    source: c.source,
    text: c.text,
    score: cosineSimilarity(queryVec, c.embedding),
  }));

  results.sort((a, b) => b.score - a.score);
  return results.filter((r) => r.score >= minScore).slice(0, topK);
}
