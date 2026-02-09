import { LoanType } from "@/enums/enums";
import z from "zod";
import { positiveMoneySchema } from "../common/moneySchema";

const maxFileSize = 250 * 1024;
const allowedFileTypes = ["image/png", "image/jpeg", "application/pdf"];

export const AddLoanSchema = z
  .object({
    notes: z.string().trim().optional(),
    fullName: z.string().trim().nonempty("Name is required"),
    bankAccountId: z.string().nonempty("Select a wallet"),
    amount: positiveMoneySchema,
    // select gives a string
    loanType: z
      .string()
      .transform(Number)
      .pipe(z.enum(LoanType, "Loan type is required")),
    loanDate: z.string().nonempty("Loan date is required"),
    dueDate: z.string().optional(),
    attachmentFile: z
      .custom<FileList>()
      .optional()
      .transform((files) => files?.[0])
      .refine(
        (file) => !file || allowedFileTypes.includes(file.type),
        "Only PNG, JPG, or PDF allowed",
      )
      .refine(
        (file) => !file || file.size <= maxFileSize,
        "File must be under 250KB",
      ),
  })
  .refine((data) => !data.dueDate || data.dueDate >= data.loanDate, {
    message: "Due date can't be before loan date",
    path: ["dueDate"],
  });

// what the FORM provides - to be used in resolver
export type AddLoanFormInput = z.input<typeof AddLoanSchema>;

// what you get AFTER validation
export type AddLoanRequest = z.output<typeof AddLoanSchema>;
