import { revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";
import type { NextRequest } from "next/server";

/**
 * Sanity calls this (a webhook) whenever an article is published, changed or deleted, so the
 * site shows the change straight away instead of at the next hourly refresh.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return new Response("Webhook secret not configured", { status: 500 });
  const { isValidSignature, body } = await parseBody<{ _type?: string }>(request, secret, true);
  if (!isValidSignature) return new Response("Invalid signature", { status: 401 });
  if (body?._type !== "post") return Response.json({ revalidated: false });
  // Nothing stale is served: the next visitor waits for the fresh page.
  revalidateTag("posts", { expire: 0 });
  return Response.json({ revalidated: true });
}
