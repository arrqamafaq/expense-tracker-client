"use client";

import Button from "@/components/ui/button";
import { FormMessage } from "@/components/ui/feedback";
import { PasswordField, TextField } from "@/components/ui/field";
import { app_Urls } from "@/core/constants/routes/app-urls";
import { resetPassword } from "@/core/services/auth/authService";
import {
  ResetPasswordFormInput,
  ResetPasswordRequest,
  resetPasswordSchema,
} from "@/schema/auth/resetPasswordSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface Props {
  email: string;
  message: string;
  onBack: () => void;
}

const ResetPasswordForm = ({ email, message, onBack }: Props) => {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormInput, unknown, ResetPasswordRequest>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email },
  });

  const submit = async (data: ResetPasswordRequest) => {
    const res = await resetPassword(data);

    if (res.isSuccess) {
      router.replace(app_Urls.login);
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
      <h1 className="text-xl font-semibold">Set a new password</h1>

      {error ? (
        <FormMessage message={error} />
      ) : (
        <FormMessage message={message} isSuccess />
      )}

      <TextField
        id="otp"
        label={`Code sent to ${email}`}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        error={errors.otp?.message}
        {...register("otp")}
      />
      <PasswordField
        id="password"
        label="New password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />
      <PasswordField
        id="confirmPassword"
        label="Confirm new password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        Change password
      </Button>
      <Button
        type="button"
        variant="secondary"
        onClick={onBack}
        className="w-full"
      >
        Use a different email
      </Button>
    </form>
  );
};

export default ResetPasswordForm;
