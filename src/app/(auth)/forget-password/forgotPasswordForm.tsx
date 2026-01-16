"use client";

import { useState } from "react";
// import { FormStateType } from "./loginForm";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ForgotPasswordFormInput,
  ForgotPasswordRequest,
  ForgotPasswordSchema,
} from "@/schema/auth/forgotPassword";
import Button from "@/components/ui/button";
import axios from "axios";
import { forgotPassword } from "@/core/services/auth/authService";
import router from "next/router";
import { FormStateType } from "../login/loginForm";

const ForgotPasswordForm = ({ setOpen }: { setOpen: (x: boolean) => void }) => {
  const [formState, setFormState] = useState<FormStateType>({
    message: "",
    isSuccess: false,
  });
  const [isLoading, setLoading] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormInput, unknown, ForgotPasswordRequest>({
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordRequest) => {
    console.log("email:", data.email);
    setLoading(true);
    const res = await forgotPassword(data);

    if (res.isSuccess) {
      setFormState({
        ...formState,
        message: res.message,
        isSuccess: res.isSuccess,
      });
      //open modal to reset password
      setOpen(true);

      setLoading(false);
    } else {
      setFormState({
        ...formState,
        message: res.problemDetails.title,
        isSuccess: res.isSuccess,
      });
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-sm p-6 rounded-md flex flex-col gap-8 items-center justify-center"
    >
      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          className="w-full text-sm px-4 py-2.5 bg-transparent block border border-zinc-800 text-zinc-50 rounded-md"
          type="email"
          placeholder="johnCarter@gmail.com"
          {...register("email")}
        />
        {errors.email?.message && (
          <p className="text-sm mt-2 text-red-500">{errors.email?.message}</p>
        )}
      </div>

      <Button
        isLoading={isLoading}
        size="regular"
        className="w-full border border-zinc-800"
      >
        Reset Password
      </Button>
      {!formState.isSuccess && formState.message && (
        <p
          className={`w-full text-center text-sm mt-2 px-4 py-2 bg-red-100 rounded-lg opacity-90 text-red-500`}
        >
          {formState.message}
        </p>
      )}
      {formState.isSuccess && formState.message && (
        <p
          className={`w-full text-center text-sm mt-2 px-4 py-2 rounded-lg bg-green-100 opacity-90 text-green-500`}
        >
          {formState.message}
        </p>
      )}
    </form>
  );
};

export default ForgotPasswordForm;
