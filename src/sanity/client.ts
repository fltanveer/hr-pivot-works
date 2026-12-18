import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import { apiVersion, dataset, projectId } from "./env";

/** Published content only, through Sanity's CDN. */
export const client = createClient({
  projectId: projectId || "unset",
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
});

/** Drafts included. Server-only: needs the read token, used for previews from the Studio. */
export function previewClient() {
  return client.withConfig({ token: process.env.SANITY_API_READ_TOKEN, useCdn: false, perspective: "drafts" });
}

const builder = createImageUrlBuilder({ projectId: projectId || "unset", dataset });
export const urlFor = (source: Parameters<typeof builder.image>[0]) => builder.image(source);
