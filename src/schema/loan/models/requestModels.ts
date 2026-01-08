import z from "zod";
import { AddLoanSchema } from "../addLoanSchema";

// what the FORM provides - to be used in resolver
export type AddLoanFormInput = z.input<typeof AddLoanSchema>;

// what you get AFTER validation
export type AddLoanRequest = z.output<typeof AddLoanSchema>;
