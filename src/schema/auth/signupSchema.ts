import z from "zod";

export const SignUpSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty("Email is required")
    .email("Invalid email address")
    .toLowerCase(),

  password: z
    .string()
    .min(8, "password must have atleast 8 chars")
    .regex(/[a-z]/, "At least one lowercase letter")
    .regex(/[A-Z]/, "At least one uppercase letter")
    .regex(/\d/, "At least one number")
    .regex(/[^A-Za-z0-9]/, "At least one special character"),

  confirmPassword: z.string(),
});

export type SignUpRequest = z.infer<typeof SignUpSchema>;
