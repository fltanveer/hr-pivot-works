import { cacheLife } from "next/cache";

/**
 * The year for the footer copyright line. Pages are prerendered, so the year is cached and
 * refreshed daily on the server: it rolls over in January without a new deploy.
 */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
