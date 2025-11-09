import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const data = await req.json().catch(() => ({} as any));
  // Simulate storing/processing. In real usage, integrate email/SMS/CRM.
  console.log("New booking request:", data);
  return NextResponse.json({ ok: true });
}
