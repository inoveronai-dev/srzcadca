import { NextResponse, type NextRequest } from "next/server";

/**
 * The original demo address is retired. The two versions now live on
 * srzcadca1.vercel.app (angler) and srzcadca2.vercel.app (boat), so any
 * request that arrives on the old host gets a plain 404.
 */
const RETIRED_HOSTS = new Set(["srzcadca.vercel.app"]);

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase().split(":")[0];
  if (RETIRED_HOSTS.has(host)) {
    return new NextResponse("Stránka nebola nájdená.", {
      status: 404,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "x-robots-tag": "noindex",
        "cache-control": "no-store",
      },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
