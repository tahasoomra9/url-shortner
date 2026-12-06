import { NextResponse } from "next/server";
import { getUrl } from "@/lib/database";

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ shortCode: string }> }
) 

{
     const { shortCode } = await params;
     const originalUrl = await getUrl(shortCode);
     if (!originalUrl) 
        {
            return new Response("Link not found: ", {status: 404});
        }
     return Response.redirect(originalUrl);

}
