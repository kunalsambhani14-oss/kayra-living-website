import { defineField, defineType } from "sanity";

export const architectInquiry = defineType({
  name: "architectInquiry",
  title: "Architect Inquiry",
  type: "document",
  readOnly: true,
  fields: [
    defineField({ name: "name", type: "string" }),
    defineField({ name: "firm", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "projectType", type: "string" }),
    defineField({ name: "message", type: "text", rows: 5 }),
    defineField({ name: "submittedAt", type: "datetime" }),
  ],
  preview: {
    select: { title: "name", subtitle: "firm" },
  },
});
