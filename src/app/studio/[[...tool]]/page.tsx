import { connection } from "next/server";
import { NextStudio } from "next-sanity/studio";
import { Suspense } from "react";
import { sanityConfigured } from "@/sanity/env";
import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

/** Rendered per request: the Studio has many sub-paths and nothing worth prerendering. */
async function RequestTime() {
  await connection();
  return null;
}

function NotConnected() {
  return (
    <main style={{ position: "fixed", inset: 0, overflow: "auto", background: "#f0f7f7", color: "#385475", fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
      <div style={{ maxWidth: 560, margin: "15vh auto", padding: 32, background: "#fff", borderRadius: 16, border: "1px solid #d3e2e5" }}>
      <h1 style={{ margin: 0, fontSize: 24, color: "#01274e" }}>The editor is not connected yet</h1>
      <p style={{ marginTop: 12 }}>
        Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> in the environment (see <code>.env.example</code>) and restart the site. Until then the site
        shows the articles bundled with it.
      </p>
      </div>
    </main>
  );
}

/** Prue's editor. Everything below this route is handled by Sanity Studio in the browser. */
export default function StudioPage() {
  return (
    <>
      <Suspense>
        <RequestTime />
      </Suspense>
      {sanityConfigured ? <NextStudio config={config} /> : <NotConnected />}
    </>
  );
}
