import z from "zod";

// the form gives a string, the request needs a number. Zero is allowed
export const moneySchema = z
  .string()
  .trim()
  .nonempty("Amount is required")
  .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid amount, like 20.50")
  .transform(Number);

// for transactions
export const positiveMoneySchema = moneySchema.refine(
  (val) => val > 0,
  "Amount must be greater than 0",
);
