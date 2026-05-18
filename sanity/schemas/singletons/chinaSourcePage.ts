import { defineField, defineType } from "sanity";

export const chinaSourcePage = defineType({
  name: "chinaSourcePage",
  title: "China Sourcing Page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      type: "object",
      fields: [
        defineField({ name: "eyebrow", type: "string" }),
        defineField({ name: "headline", type: "string" }),
        defineField({ name: "sub", type: "text", rows: 3 }),
        defineField({ name: "image", type: "imageWithMeta" }),
      ],
    }),
    defineField({
      name: "storyBlocks",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "eyebrow", type: "string" },
            { name: "headline", type: "string" },
            { name: "body", type: "array", of: [{ type: "block" }] },
            { name: "image", type: "imageWithMeta" },
            {
              name: "layout",
              type: "string",
              options: {
                list: ["image-left", "image-right", "full-bleed"],
              },
              initialValue: "image-right",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "tripFeatures",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string" },
            { name: "description", type: "text", rows: 3 },
          ],
        },
      ],
    }),
    defineField({
      name: "gallery",
      type: "array",
      of: [{ type: "imageWithMeta" }],
    }),
    defineField({
      name: "trustSection",
      type: "object",
      fields: [
        defineField({ name: "headline", type: "string" }),
        defineField({ name: "body", type: "text", rows: 4 }),
      ],
    }),
    defineField({ name: "seo", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "China Sourcing Page" }) },
});
