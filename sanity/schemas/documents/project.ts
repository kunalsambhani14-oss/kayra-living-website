import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "type",
      type: "string",
      options: {
        list: [
          { title: "Residential", value: "residential" },
          { title: "Furniture Installation", value: "installation" },
          { title: "Full Interior", value: "interior" },
          { title: "Sourcing Project", value: "sourcing" },
        ],
      },
    }),
    defineField({
      name: "location",
      type: "string",
    }),
    defineField({
      name: "completionYear",
      type: "number",
      validation: (r) => r.min(2000).max(2100),
    }),
    defineField({
      name: "heroImage",
      type: "imageWithMeta",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "narrative",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "images",
      title: "Gallery",
      type: "array",
      of: [{ type: "imageWithMeta" }],
    }),
    defineField({
      name: "beforeAfter",
      title: "Before / After pairs",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "before", type: "imageWithMeta" },
            { name: "after", type: "imageWithMeta" },
          ],
        },
      ],
    }),
    defineField({
      name: "featured",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "seo", type: "seo" }),
  ],
  preview: {
    select: { title: "title", subtitle: "location", media: "heroImage" },
  },
});
