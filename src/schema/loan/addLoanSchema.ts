import { LoanType } from "@/enums/enums";
import z from "zod";

export const AddLoanSchema = z.object({
  notes: z.string().trim().optional(),
  fullName: z.string().trim().nonempty("Income source is required"),
  bankAccountId: z
    .string()
    .trim()
    .nonempty("Wallet to add money to is required"),
  amount: z
    .string()
    .min(1, "Amount is required")
    .refine(
      (val) => /^\d*(\.\d+)?$/.test(val),
      "Balance must be a valid decimal number"
    )
    .transform((val) => Number(val))
    .refine((val) => val >= 0, "Can't be negative"),
  loanType: z.nativeEnum(LoanType, "Loan Type is required"), //need to handle this

  loanDate: z
    .string()
    .min(1, "Loan date is required")
    .transform((val) => new Date(val)),

  dueDate: z
    .string()
    .optional()
    .transform((val) => (val ? new Date(val) : undefined)),

  // File upload
  attachmentFile: z
    .any()
    .optional()
    .refine(
      (files) =>
        !files || (typeof window !== "undefined" && files instanceof FileList),
      "Invalid file input"
    )
    .refine(
      (files) =>
        !files ||
        files.length === 0 ||
        ["image/png", "image/jpeg", "application/pdf"].includes(files[0].type),
      "Only PNG, JPG, or PDF allowed"
    )
    .refine(
      (files) => !files || files.length === 0 || files[0].size <= 250 * 1024,
      "File must be under 250KB"
    )
    .transform((files) => (files?.length ? files[0] : undefined)),
});
