import { getUrl } from "@/lib/database";

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ shortCode: string }> }
) 

{
     const { shortCode } = await params;
     let originalUrl: string | undefined;
     try {
         originalUrl = await getUrl(shortCode);
     } catch (error) {
         console.error("Failed to retrieve shortened URL:", error);
         return new Response("Unable to retrieve this link", { status: 500 });
     }
     if (!originalUrl) 
        {
            return new Response("Link not found: ", {status: 404});
        }
     return Response.redirect(originalUrl);

}
