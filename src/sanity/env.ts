/**
 * Sanity connection settings. The project ID and dataset are public (they ship to the browser
 * with the Studio). Tokens are server-only and never prefixed with NEXT_PUBLIC_.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";

/** Until a project ID is set, the site keeps reading the articles bundled in the repo. */
export const sanityConfigured = /^[a-z0-9]+$/.test(projectId);
