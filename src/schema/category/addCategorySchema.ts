import z from "zod";

export const AddCategorySchema = z.object({
  name: z.string().trim().nonempty("Category name is required"),
  icon: z.string().trim().nonempty("Icon is required"),
  // empty or 0 means no limit
  limit: z
    .string()
    .trim()
    .regex(/^(\d+(\.\d{1,2})?)?$/, "Enter a valid amount, like 500.00")
    .transform(Number),
});
