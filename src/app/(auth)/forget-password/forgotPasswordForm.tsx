"use client";

import Button from "@/components/ui/button";
import { FormMessage } from "@/components/ui/feedback";
import { TextField } from "@/components/ui/field";
import { forgotPassword } from "@/core/services/auth/authService";
import {
  ForgotPasswordFormInput,
  ForgotPasswordRequest,
  ForgotPasswordSchema,
} from "@/schema/auth/forgotPassword";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface Props {
  onSent: (email: string, message: string) => void;
}

const ForgotPasswordForm = ({ onSent }: Props) => {
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormInput, unknown, ForgotPasswordRequest>({
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const submit = async (data: ForgotPasswordRequest) => {
    const res = await forgotPassword(data);

    if (res.isSuccess) {
      onSent(data.email, res.message);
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
      <div>
        <h1 className="text-xl font-semibold">Forgot password</h1>
        <p className="mt-1 text-sm text-muted">
          We&apos;ll email you a code to set a new password.
        </p>
      </div>

      <TextField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />

      <FormMessage message={error} />

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        Send code
      </Button>
    </form>
  );
};

export default ForgotPasswordForm;
