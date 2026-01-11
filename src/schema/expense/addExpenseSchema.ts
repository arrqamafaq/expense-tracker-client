import z from "zod";

export const AddExpenseSchema = z.object({
  notes: z.string().trim().optional(),
  description: z.string().trim().nonempty("Expense desciption is required"),
  categoryId: z
    .string()
    .trim()
    .nonempty("Category to add expense to is required"),
  bankAccountId: z.string().trim().nonempty("Wallet to spend from is required"),
  amount: z
    .string()
    .min(1, "Amount is required")
    .refine(
      (val) => /^\d*(\.\d+)?$/.test(val),
      "Balance must be a valid decimal number"
    )
    .transform((val) => Number(val))
    .refine((val) => val >= 0, "Can't be negative"),
});
