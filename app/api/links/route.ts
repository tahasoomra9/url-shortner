import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { saveUrl } from "@/lib/database";

export async function POST(req: Request) {
  const { url } = await req.json();

  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error();
  } catch {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  const code = nanoid(6);

  await saveUrl(code, url);
  const origin = new URL(req.url).origin;
  return NextResponse.json({ short_url: `${origin}/${code}` });
}
