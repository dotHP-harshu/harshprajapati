import { NextResponse } from "next/server";
import OpenAI from "openai";
import {
  buildBaseSystemPrompt,
  formatRetrievedChunks,
} from "@/lib/portfolio-context";
import { retrieveRelevant } from "@/lib/rag";

export const runtime = "nodejs";
export const maxDuration = 60;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function isValidMessage(message: unknown): message is ChatMessage {
  if (!message || typeof message !== "object") return false;
  const candidate = message as Record<string, unknown>;
  return (
    (candidate.role === "user" || candidate.role === "assistant") &&
    typeof candidate.content === "string" &&
    candidate.content.trim().length > 0
  );
}

export async function POST(request: Request) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "The AI assistant is not configured yet. Please try again later." },
      { status: 500 },
    );
  }

  let messages: unknown;
  try {
    ({ messages } = await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json(
      { error: "At least one message is required." },
      { status: 400 },
    );
  }

  const history = messages.filter(isValidMessage).slice(-10);
  if (history.length === 0) {
    return NextResponse.json(
      { error: "No valid messages provided." },
      { status: 400 },
    );
  }

  const client = new OpenAI({
    apiKey,
    baseURL: "https://api.groq.com/openai/v1",
  });

  const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

  try {
    const lastUserMessage =
      [...history].reverse().find((m) => m.role === "user")?.content ?? "";
    const retrieved = await retrieveRelevant(lastUserMessage, client);

    const systemPrompt = [
      buildBaseSystemPrompt(),
      "",
      "=== RETRIEVED KNOWLEDGE ===",
      formatRetrievedChunks(retrieved),
    ].join("\n");

    const completion = await client.chat.completions.create({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        ...history,
      ],
      temperature: 0.4,
      max_tokens: 2048,
    });

    const reply = completion.choices[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json(
        { error: "The assistant returned an empty response." },
        { status: 500 },
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Something went wrong while getting a response. Please try again." },
      { status: 500 },
    );
  }
}
