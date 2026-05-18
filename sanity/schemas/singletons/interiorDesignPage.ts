import { defineField, defineType } from "sanity";

export const interiorDesignPage = defineType({
  name: "interiorDesignPage",
  title: "Interior Design Page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      type: "object",
      fields: [
        defineField({ name: "eyebrow", type: "string" }),
        defineField({ name: "headline", type: "string" }),
        defineField({ name: "sub", type: "text", rows: 2 }),
        defineField({ name: "image", type: "imageWithMeta" }),
      ],
    }),
    defineField({
      name: "approach",
      type: "object",
      fields: [
        defineField({ name: "headline", type: "string" }),
        defineField({ name: "body", type: "array", of: [{ type: "block" }] }),
        defineField({
          name: "steps",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                { name: "title", type: "string" },
                { name: "description", type: "text", rows: 2 },
              ],
            },
          ],
        }),
      ],
    }),
    defineField({
      name: "moodboard",
      type: "array",
      of: [{ type: "imageWithMeta" }],
    }),
    defineField({
      name: "featuredProjects",
      type: "array",
      of: [{ type: "reference", to: [{ type: "project" }] }],
    }),
    defineField({ name: "seo", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Interior Design Page" }) },
});
