import z from "zod";

export const SignInSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty("Email is required")
    .email("Invalid email address"),
  password: z
    .string()
    .trim()
    .nonempty("password is required")
    .min(8, "length should be atleast 8 characters"),
  // .regex(/[a-z]/, "At least one lowercase letter")
  // .regex(/[A-Z]/, "At least one uppercase letter")
  // .regex(/\d/, "At least one number")
  // .regex(/[^A-Za-z0-9]/, "At least one special character"),
});

export type SignInRequest = z.infer<typeof SignInSchema>;
