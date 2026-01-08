import z from "zod";
import { AddTransferSchema } from "../addTransferSchema";

// what the FORM provides - to be used in resolver
export type AddTransferFormInput = z.input<typeof AddTransferSchema>;

// what you get AFTER validation
export type AddTransferRequest = z.output<typeof AddTransferSchema>;
