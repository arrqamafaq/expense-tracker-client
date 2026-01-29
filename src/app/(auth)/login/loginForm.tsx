"use client";

import Button from "@/components/ui/button";
import { FormMessage } from "@/components/ui/feedback";
import { PasswordField, TextField } from "@/components/ui/field";
import { app_Urls } from "@/core/constants/routes/app-urls";
import { signIn } from "@/core/services/auth/authService";
import { SignInRequest, SignInSchema } from "@/schema/auth/signinSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

const LoginForm = () => {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInRequest>({
    resolver: zodResolver(SignInSchema),
  });

  const submit = async (model: SignInRequest) => {
    const res = await signIn(model);

    if (res.isSuccess) {
      router.replace(app_Urls.dashboard);
    } else {
      setError(res.problemDetails.title);
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="flex flex-col gap-5"
    >
      <h1 className="text-xl font-semibold">Log in</h1>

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
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />

      <FormMessage message={error} />

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        Log in
      </Button>

      <div className="flex justify-between text-sm">
        <Link href={app_Urls.signup} className="text-accent hover:underline">
          Create account
        </Link>
        <Link
          href={app_Urls.forgotPassword}
          className="text-accent hover:underline"
        >
          Forgot password?
        </Link>
      </div>
    </form>
  );
};

export default LoginForm;
