import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

/** "Leave preview": turns draft mode off and returns to the same page as a normal visitor. */
export async function POST(request: NextRequest) {
  (await draftMode()).disable();
  const back = request.nextUrl.searchParams.get("to") ?? "/";
  return NextResponse.redirect(new URL(back.startsWith("/") ? back : "/", request.url), 303);
}
