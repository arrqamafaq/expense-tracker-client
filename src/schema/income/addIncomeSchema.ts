import z from "zod";

export const AddIncomeSchema = z.object({
  notes: z.string().trim().optional(),
  IncomeSource: z.string().trim().nonempty("Income source is required"),
  BankAccountId: z
    .string()
    .trim()
    .nonempty("Wallet to add money to is required"),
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
