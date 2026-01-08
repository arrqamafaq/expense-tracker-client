import z from "zod";
import { AddCategorySchema } from "../addCategorySchema";

// what the FORM provides - to be used in resolver
export type AddCategoryFormInput = z.input<typeof AddCategorySchema>;

// what you get AFTER validation
export type AddCategoryRequest = z.output<typeof AddCategorySchema>;
