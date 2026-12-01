import { NextRequest, NextResponse } from "next/server";
import { createWebinarSignup } from "@/lib/db/platform-store";

const DECEMBER_EVENT = "2026-12-10";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const whatsapp = typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
    const event = body.event === DECEMBER_EVENT ? DECEMBER_EVENT : null;
    if (!name || !email.includes("@") || !whatsapp) {
      return NextResponse.json({ error: "Name, WhatsApp, and email are required." }, { status: 400 });
    }
    const signup = await createWebinarSignup({ name, email, whatsapp, event });
    return NextResponse.json({ signup });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Submission failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
