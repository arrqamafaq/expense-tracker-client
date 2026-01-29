"use client";

import Button from "@/components/ui/button";
import { FormMessage } from "@/components/ui/feedback";
import { PasswordField, TextField } from "@/components/ui/field";
import { app_Urls } from "@/core/constants/routes/app-urls";
import { signIn, signUp } from "@/core/services/auth/authService";
import { SignUpRequest, SignUpSchema } from "@/schema/auth/signupSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

const SignUpForm = () => {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpRequest>({
    resolver: zodResolver(SignUpSchema),
  });

  const submit = async (model: SignUpRequest) => {
    const res = await signUp(model);

    if (!res.isSuccess) {
      setError(res.problemDetails.title);
      return;
    }

    const login = await signIn(model);
    router.replace(login.isSuccess ? app_Urls.dashboard : app_Urls.login);
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="flex flex-col gap-5"
    >
      <h1 className="text-xl font-semibold">Create account</h1>

      <TextField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <PasswordField
        id="password"
        label="Password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />
      <PasswordField
        id="confirmPassword"
        label="Confirm password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      <FormMessage message={error} />

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        Create account
      </Button>

      <p className="text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href={app_Urls.login} className="text-accent hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
};

export default SignUpForm;
