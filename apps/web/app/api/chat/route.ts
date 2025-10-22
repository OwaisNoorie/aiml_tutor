import { NextRequest, NextResponse } from "next/server";

const RAG_URL = process.env.RAG_URL || "http://localhost:8002";
const GRADER_URL = process.env.GRADER_URL || "http://localhost:8001";

/**
 * Minimal chat endpoint.
 * - Calls naive RAG /search for context.
 * - Returns a short, helpful answer (no LLM yet).
 */
export async function POST(req: NextRequest) {
  const { message } = await req.json();
  try {
    const r = await fetch(`${RAG_URL}/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: message ?? "" })
    });
    const data = await r.json();
    const top = data?.matches?.[0]?.text ?? "";
    const reply = [
      "Here’s a short answer based on your notes:",
      top.split("\n").slice(0, 12).join("\n"),
      "",
      "Want a quiz or a tiny coding task? Try: 'quiz me on metrics' or 'code: write add(a,b)'"
    ].join("\n");

    return NextResponse.json({ reply });
  } catch (e:any) {
    return NextResponse.json({ reply: "RAG service unreachable. Check RAG_URL." }, { status: 200 });
  }
}
