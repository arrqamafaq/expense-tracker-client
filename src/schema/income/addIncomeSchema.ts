import z from "zod";
import { positiveMoneySchema } from "../common/moneySchema";

export const AddIncomeSchema = z.object({
  notes: z.string().trim().optional(),
  incomeSource: z.string().trim().nonempty("Income source is required"),
  bankAccountId: z.string().nonempty("Select a wallet"),
  amount: positiveMoneySchema,
});

// what the FORM provides - to be used in resolver
export type AddIncomeFormInput = z.input<typeof AddIncomeSchema>;

// what you get AFTER validation
export type AddIncomeRequest = z.output<typeof AddIncomeSchema>;
