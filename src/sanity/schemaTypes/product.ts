import { defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Item name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "brand",
      title: "Brand",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "price",
      title: "Price (USD)",
      type: "number",
      validation: (r) => r.required().positive(),
    }),
    defineField({
      name: "size",
      title: "Size",
      type: "string",
      description: "e.g. M, 32x30, 10.5",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "condition",
      title: "Condition",
      type: "string",
      options: {
        list: [
          { title: "Excellent", value: "Excellent" },
          { title: "Very Good", value: "Very Good" },
          { title: "Good", value: "Good" },
          { title: "Fair", value: "Fair" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "type",
      title: "Product type",
      type: "string",
      options: {
        list: [
          "Shirts & Tops",
          "Sweatshirts & Hoodies",
          "Jackets & Coats",
          "Pants",
          "Shorts",
          "Shoes",
          "Accessories",
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "gender",
      title: "Gender",
      type: "string",
      options: {
        list: ["Men", "Women", "Unisex"],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 6,
    }),
    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (r) => r.min(1),
    }),
    defineField({
      name: "isStaffPick",
      title: "Staff Pick?",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "isAvailable",
      title: "Available?",
      type: "boolean",
      initialValue: true,
      description: "Uncheck when sold.",
    }),
  ],
  preview: {
    select: {
      title: "title",
      brand: "brand",
      media: "photos.0",
      available: "isAvailable",
    },
    prepare({ title, brand, media, available }) {
      return {
        title: `${brand} — ${title}`,
        subtitle: available ? "Available" : "SOLD",
        media,
      };
    },
  },
});
