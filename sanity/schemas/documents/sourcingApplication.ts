import { defineField, defineType } from "sanity";

export const sourcingApplication = defineType({
  name: "sourcingApplication",
  title: "Sourcing Trip Application",
  type: "document",
  readOnly: true,
  fields: [
    defineField({ name: "name", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "profession", type: "string" }),
    defineField({ name: "projectDescription", type: "text", rows: 4 }),
    defineField({ name: "preferredDate", type: "date" }),
    defineField({ name: "submittedAt", type: "datetime" }),
  ],
  preview: {
    select: { title: "name", subtitle: "profession" },
  },
});
