import { NextRequest, NextResponse } from "next/server";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwTCCEdXyPrqaE4yZ5qtcKNZU5WSr99XxqH5IrCGusTJPuRZhebjeQiQyWngG0DCkXQ/exec";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const params = new URLSearchParams({
    name: body.name ?? "",
    email: body.email ?? "",
    rating: body.rating ?? "",
    useful: body.useful ?? "",
    message: body.message ?? "",
  });

  try {
    await fetch(`${SCRIPT_URL}?${params.toString()}`, { redirect: "follow" });
  } catch {
    // ignore
  }

  return NextResponse.json({ result: "success" });
}
