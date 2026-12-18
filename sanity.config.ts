"use client";

/**
 * The editor Prue uses to write From the Field articles, mounted at /studio.
 */
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

export default defineConfig({
  name: "hr-pivot-works",
  title: "HR Pivot Works",
  basePath: "/studio",
  projectId: projectId || "unset",
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      title: "Articles",
      structure: (S) =>
        S.list()
          .title("From the Field")
          .items([
            S.listItem()
              .title("All articles")
              .schemaType("post")
              .child(S.documentTypeList("post").title("All articles").defaultOrdering([{ field: "publishedAt", direction: "desc" }])),
          ]),
    }),
    presentationTool({
      title: "Preview",
      previewUrl: { initial: "/insights", previewMode: { enable: "/api/draft-mode/enable" } },
      resolve: {
        locations: {
          post: {
            select: { title: "title", slug: "slug.current" },
            resolve: (doc) => ({
              locations: [
                { title: doc?.title || "Untitled", href: `/insights/${doc?.slug}` },
                { title: "From the Field", href: "/insights" },
              ],
            }),
          },
        },
      },
    }),
  ],
  document: {
    // Only articles exist; keep the "create" menu to that one type.
    newDocumentOptions: (prev) => prev.filter((t) => t.templateId === "post"),
  },
  apiVersion,
});
