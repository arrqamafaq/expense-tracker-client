import z from "zod";

export const SignInSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty("Email is required")
    .email("Invalid email address"),
  password: z.string().nonempty("Password is required"),
});

export type SignInRequest = z.infer<typeof SignInSchema>;
