import { defineArrayMember, defineField, defineType } from "sanity";

export const CATEGORIES = ["AI & Workforce Transformation", "AI in the Workplace", "AI & People Risk", "From the Field"];

/** One From the Field article. Field order follows how Prue writes: words first, settings after. */
export const post = defineType({
  name: "post",
  title: "Article",
  type: "document",
  groups: [
    { name: "write", title: "Write", default: true },
    { name: "settings", title: "Settings" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "write",
      validation: (r) => r.required().max(120),
    }),
    defineField({
      name: "excerpt",
      title: "Summary",
      description: "Two or three sentences. Shown on the article cards and under the title in search results.",
      type: "text",
      rows: 3,
      group: "write",
      validation: (r) => r.required().max(320),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      description: "Landscape works best. Drag the circle to choose which part stays in view when the image is cropped.",
      type: "image",
      options: { hotspot: true },
      group: "write",
      fields: [
        defineField({
          name: "alt",
          title: "Describe the image",
          description: "For people using screen readers, e.g. “An open notebook and a teal pencil on a desk”.",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "body",
      title: "Article",
      description: "Paste from Word, Google Docs or LinkedIn. Use Heading for section titles.",
      type: "array",
      group: "write",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraph", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Subheading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [{ title: "Bullet list", value: "bullet" }],
          marks: {
            decorators: [{ title: "Bold", value: "strong" }],
            annotations: [
              defineArrayMember({
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "Web address",
                    type: "url",
                    validation: (r) => r.required().uri({ scheme: ["http", "https", "mailto"], allowRelative: true }),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      group: "settings",
      options: { list: CATEGORIES, layout: "dropdown" },
      initialValue: "From the Field",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publish date",
      description: "Set a future date to schedule the article. It goes live within the hour after that time.",
      type: "datetime",
      group: "settings",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      description: "Click Generate after writing the title. Avoid changing it once the article is live, or old links will break.",
      type: "slug",
      group: "settings",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "kicker",
      title: "Label above the title (optional)",
      description: "For newsletter issues, e.g. “Leadership & People Insight · May 2026”. Leave blank to show the category.",
      type: "string",
      group: "settings",
    }),
    defineField({
      name: "description",
      title: "Google description (optional)",
      description: "Up to about 155 characters. Leave blank to use the summary.",
      type: "text",
      rows: 2,
      group: "settings",
      validation: (r) => r.max(200).warning("Google shows about 155 characters."),
    }),
  ],
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: {
    select: { title: "title", date: "publishedAt", category: "category", media: "coverImage" },
    prepare: ({ title, date, category, media }) => ({
      title,
      subtitle: [date ? new Date(date).toLocaleDateString("en-US", { dateStyle: "medium" }) : "No date", category].filter(Boolean).join(" · "),
      media,
    }),
  },
});
