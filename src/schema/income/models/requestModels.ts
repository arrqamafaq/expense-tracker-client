import z from "zod";
import { AddIncomeSchema } from "../addIncomeSchema";

// what the FORM provides - to be used in resolver
export type AddIncomeFormInput = z.input<typeof AddIncomeSchema>;

// what you get AFTER validation
export type AddIncomeRequest = z.output<typeof AddIncomeSchema>;
