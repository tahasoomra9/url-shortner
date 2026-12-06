import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { saveUrl } from "@/lib/database";

export async function POST(req: Request) {
  let requestBody: unknown;
  try {
    requestBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (
    typeof requestBody !== "object" ||
    requestBody === null ||
    !("url" in requestBody) ||
    typeof requestBody.url !== "string"
  ) {
    return NextResponse.json({ error: "A URL is required" }, { status: 400 });
  }

  const url = requestBody.url.trim();

  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) {
      return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  const code = nanoid(6);

  try {
    await saveUrl(code, url);
  } catch (error) {
    console.error("Failed to save shortened URL:", error);
    return NextResponse.json(
      { error: "Unable to save this URL. Please try again." },
      { status: 500 }
    );
  }

  const origin = new URL(req.url).origin;
  return NextResponse.json({ short_url: `${origin}/${code}` });
}
