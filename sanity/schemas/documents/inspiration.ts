import { defineField, defineType } from "sanity";

export const inspiration = defineType({
  name: "inspiration",
  title: "Inspiration",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({
      name: "image",
      type: "imageWithMeta",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      type: "string",
      options: {
        list: [
          { title: "Living", value: "living" },
          { title: "Bedroom", value: "bedroom" },
          { title: "Dining", value: "dining" },
          { title: "Outdoor", value: "outdoor" },
          { title: "Detail", value: "detail" },
        ],
      },
    }),
    defineField({
      name: "tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
  ],
  preview: { select: { title: "title", subtitle: "category", media: "image" } },
});
