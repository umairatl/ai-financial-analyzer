import Anthropic from "@anthropic-ai/sdk";
import { DEMO_DATA } from "../../data/dummyData";
import { NextRequest, NextResponse } from "next/server";

// Creates a connection to Anthropic. Auto-reads ANTHROPIC_API_KEY from .env.local
const client = new Anthropic();

// Secret instruction sent to Claude before any user message.
// Gives Claude its personality, rules, and the full transaction data.
// The user never sees this — it only exists on the server.
const SYSTEM_PROMPT = `You are FinTrack AI, a helpful financial assistant.
You have access to the user's transaction data below. Answer questions about their spending concisely and helpfully.
Keep responses short (2-4 sentences max). Use RM for currency amounts.

Transaction data:
${JSON.stringify(DEMO_DATA, null, 2)}`;

// POST makes this a Next.js API route — runs on the server, not the browser.
// Triggered when the frontend calls fetch("/api/chat", { method: "POST" })
export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 512,
    system: SYSTEM_PROMPT,
    messages,
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";

  return NextResponse.json({ reply: text });
}
