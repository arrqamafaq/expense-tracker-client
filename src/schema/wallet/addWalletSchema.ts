import z from "zod";

export const addWalletSchema = z.object({
  bankName: z.string().trim().nonempty("Bank name is required"),
  accountHolderName: z
    .string()
    .trim()
    .nonempty("Account Holder's name is required"),
  accountNumber: z.coerce
    .number()
    .int("Account number must be an integer")
    .gte(1000, "Add only last 4 digits")
    .lte(9999, "Add only last 4 digits"),
  totalMoney: z
    .string()
    .min(1, "Balance is required")
    .refine(
      (val) => /^\d*(\.\d+)?$/.test(val),
      "Balance must be a valid decimal number"
    )
    .transform((val) => Number(val))
    .refine((val) => val >= 0, "Can't be negative"),
});

// what the FORM provides - to be used in resolver
export type AddWalletFormInput = z.input<typeof addWalletSchema>;

// what you get AFTER validation
export type AddWalletRequest = z.output<typeof addWalletSchema>;
