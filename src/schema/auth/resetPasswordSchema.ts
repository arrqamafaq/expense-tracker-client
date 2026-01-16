import z from "zod";

export const resetPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty("Email is required")
    .email("Invalid email address")
    .toLowerCase(),
  otp: z.string().trim(),
  // .regex(/[^0-9]/, "Numbers only"),
  password: z
    .string()
    .min(8, "password must have atleast 8 chars")
    .regex(/[a-z]/, "At least one lowercase letter")
    .regex(/[A-Z]/, "At least one uppercase letter")
    .regex(/\d/, "At least one number")
    .regex(/[^A-Za-z0-9]/, "At least one special character"),
  confirmPassword: z.string(),
});

// what the FORM provides - to be used in resolver
export type ResetPasswordFormInput = z.input<typeof resetPasswordSchema>;

// what you get AFTER validation
export type ResetPasswordRequest = z.output<typeof resetPasswordSchema>;
