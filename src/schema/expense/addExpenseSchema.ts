import z from "zod";
import { positiveMoneySchema } from "../common/moneySchema";

export const AddExpenseSchema = z.object({
  notes: z.string().trim().optional(),
  description: z.string().trim().nonempty("Description is required"),
  categoryId: z.string().nonempty("Select a category"),
  bankAccountId: z.string().nonempty("Select a wallet"),
  amount: positiveMoneySchema,
});

// what the FORM provides - to be used in resolver
export type AddExpenseFormInput = z.input<typeof AddExpenseSchema>;

// what you get AFTER validation
export type AddExpenseRequest = z.output<typeof AddExpenseSchema>;
