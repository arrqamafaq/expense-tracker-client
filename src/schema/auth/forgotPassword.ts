import z from "zod";

export const ForgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty("Email is required")
    .email("Invalid email address")
    .toLowerCase(),
});

// what the FORM provides - to be used in resolver
export type ForgotPasswordFormInput = z.input<typeof ForgotPasswordSchema>;

// what you get AFTER validation
export type ForgotPasswordRequest = z.output<typeof ForgotPasswordSchema>;
