import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, message } = body || {};

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // Placeholder: here the backend would enqueue the message, send via SMTP/Gmail OAuth2 or forward.
    // For now, accept and return success so frontend QA and validation can proceed.

    console.log("/api/contact received:", { name, email, message });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("/api/contact error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
