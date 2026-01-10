"use client";

import Button from "@/components/ui/button";
import { signUp } from "@/core/services/auth/authService";
import { SignUpRequest, SignUpSchema } from "@/schema/auth/signupSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/dist/client/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface FormStateType {
  message: string;
  isSuccess: boolean;
}

const SignUpForm = () => {
  const [formState, setFormState] = useState<FormStateType>({
    message: "",
    isSuccess: false,
  });
  const [isLoading, setLoading] = useState<boolean>(false);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpRequest>({
    resolver: zodResolver(SignUpSchema),
  });

  const submit = async (model: SignUpRequest) => {
    setLoading(true);
    console.log(model);

    if (model.password !== model.confirmPassword) {
      setLoading(false);

      setFormState({
        ...formState,
        message: "Password doesnot match",
        isSuccess: false,
      });
      return;
    }

    const res = await signUp(model);

    if (res.isSuccess) {
      setFormState({
        ...formState,
        message: res.message,
        isSuccess: res.isSuccess,
      });
      router.push("login");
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
      onSubmit={handleSubmit(submit)}
      className="w-full max-w-sm p-6 rounded-md flex flex-col gap-8 items-center justify-center"
    >
      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          className="w-full text-sm px-4 py-2.5 bg-transparent block border border-zinc-500 text-zinc-50 rounded-md"
          type="email"
          placeholder="johnCarter@gmail.com"
          {...register("email")}
        />
        {errors.email?.message && (
          <p className="text-sm mt-2 text-red-500">{errors.email?.message}</p>
        )}
      </div>

      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="text"
          placeholder="password"
          className="w-full text-sm px-4 py-2.5 bg-transparent block border border-zinc-500 text-zinc-50 rounded-md"
          {...register("password")}
        />
        {errors.password?.message && (
          <p className="text-sm mt-2 text-red-500">
            {errors.password?.message}
          </p>
        )}
      </div>

      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="confirmPassword">
          Confirm Password
        </label>
        <input
          id="confirmPassword"
          type="text"
          placeholder="confirm password"
          className="w-full text-sm px-4 py-2.5 bg-transparent block border border-zinc-500 text-zinc-50 rounded-md"
          {...register("confirmPassword")}
        />
        {errors.confirmPassword?.message && (
          <p className="text-sm mt-2 text-red-500">
            {errors.confirmPassword?.message}
          </p>
        )}
      </div>

      {/* <button
        type="submit"
        disabled={isLoading}
        className="w-full px-4 py-2.5 bg-zinc-800 mt-4 flex justify-center items-center gap-2 hover:bg-zinc-700"
      >
        {isLoading && <IconLoader size={16} />}
        Sign Up
      </button> */}

      <Button
        isLoading={isLoading}
        size="regular"
        className="w-full border border-zinc-800"
      >
        Sign Up
      </Button>

      <div className="w-full flex flex-col items-center justify-center gap-4">
        <Link href="login" className="text-sm text-blue-500 block">
          Already have an Account? Login
        </Link>
        <Link href="forget-password" className="text-sm text-blue-500">
          Forgot Password?
        </Link>
      </div>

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

export default SignUpForm;
