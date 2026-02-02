import z from "zod";
import { moneySchema } from "../common/moneySchema";

export const addWalletSchema = z.object({
  bankName: z.string().trim().nonempty("Bank name is required"),
  accountHolderName: z
    .string()
    .trim()
    .nonempty("Account holder's name is required"),
  accountNumber: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Enter the last 4 digits only"),
  totalMoney: moneySchema,
});

// what the FORM provides - to be used in resolver
export type AddWalletFormInput = z.input<typeof addWalletSchema>;

// what you get AFTER validation
export type AddWalletRequest = z.output<typeof addWalletSchema>;
