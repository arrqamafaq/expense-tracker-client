import z from "zod";

export const addWalletSchema = z.object({
  bankName: z.string().trim().nonempty("Bank name is required"),
  accountHolderName: z
    .string()
    .trim()
    .nonempty("Account Holder's name is required"),
  accountNumber: z.coerce
    .number()
    .min(4, "Account number is required, add only last 4 digits")
    .max(4, "Add only last 4 digits"),
  totalMoney: z.coerce
    .number()
    .nonnegative("Can't be negative")
    .min(0, "min is 0"),
});

export type AddWalletRequest = z.infer<typeof addWalletSchema>;
