import { writeFileSync } from "node:fs";
import path from "node:path";
import { VoyageAIClient } from "voyageai";
import { buildCorpus } from "../lib/portfolio-context";
import { loadEnvConfig } from "@next/env";
loadEnvConfig(process.cwd());

const MODEL = process.env.VOYAGE_MODEL || "voyage-4";
const OUT = path.join(process.cwd(), "src", "data", "vector-index.json");

async function main() {
  const apiKey = process.env.VOYAGE_API_KEY;
  if (!apiKey) {
    console.warn(
      "VOYAGE_API_KEY is not set. Skipping vector index generation. " +
        "Set it (e.g. on Vercel) to build the index during deployment.",
    );
    process.exit(0);
  }

  const corpus = buildCorpus();
  console.log(`Embedding ${corpus.length} chunks with ${MODEL}...`);

  const client = new VoyageAIClient({ apiKey });
  const res = await client.embed({
    input: corpus.map((c) => c.text),
    model: MODEL,
    inputType: "document",
  });

  const chunks = corpus.map((c, i) => ({
    id: `${c.source}-${i}`,
    source: c.source,
    text: c.text,
    embedding: res.data?.[i]?.embedding as number[],
  }));

  writeFileSync(OUT, JSON.stringify({ model: MODEL, chunks }, null, 2));
  console.log(`Wrote ${chunks.length} vectors to ${OUT}`);
  console.log(
    "Remember to commit this file so it ships with the build. Re-run whenever portfolio data changes.",
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
