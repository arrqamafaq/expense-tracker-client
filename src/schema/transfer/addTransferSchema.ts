import z from "zod";

export const AddTransferSchema = z.object({
  notes: z.string().trim().optional(),
  description: z.string().trim().nonempty("Expense desciption is required"),
  fromId: z
    .string()
    .trim()
    .nonempty("From Wallet to self transfer is required"),
  toId: z.string().trim().nonempty("To Wallet to self transfer is required"),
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
