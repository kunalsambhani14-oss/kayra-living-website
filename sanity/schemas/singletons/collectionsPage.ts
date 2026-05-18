import { defineField, defineType } from "sanity";

export const collectionsPage = defineType({
  name: "collectionsPage",
  title: "Collections Page",
  type: "document",
  fields: [
    defineField({ name: "eyebrow", type: "string" }),
    defineField({ name: "headline", type: "string" }),
    defineField({ name: "intro", type: "text", rows: 4 }),
    defineField({ name: "heroImage", type: "imageWithMeta" }),
    defineField({ name: "seo", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Collections Page" }) },
});
