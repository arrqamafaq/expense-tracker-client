import z from "zod";

export const AddCategorySchema = z.object({
  name: z.string().trim().nonempty("Category name is required"),
  icon: z.string().trim().nonempty("Category name is required"),
  limit: z
    .string()
    .refine(
      (val) => /^\d*(\.\d+)?$/.test(val),
      "Balance must be a valid decimal number"
    )
    .optional()
    .transform((val) => Number(val))
    .refine((val) => val >= 0, "Can't be negative"),
});
