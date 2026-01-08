import z from "zod";
import { AddExpenseSchema } from "../addExpenseSchema";

// what the FORM provides - to be used in resolver
export type AddExpenseFormInput = z.input<typeof AddExpenseSchema>;

// what you get AFTER validation
export type AddExpenseRequest = z.output<typeof AddExpenseSchema>;
