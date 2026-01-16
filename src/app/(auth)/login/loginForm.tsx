"use client";

import ForgotPasswordModal from "@/components/custom/resetPasswordModal";
import Button from "@/components/ui/button";
import { authToken } from "@/core/constants/routes/storage-names";
import { signIn } from "@/core/services/auth/authService";
import { SignInRequest, SignInSchema } from "@/schema/auth/signinSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export interface FormStateType {
  message: string;
  isSuccess: boolean;
}

const LoginForm = () => {
  const [formState, setFormState] = useState<FormStateType>({
    message: "",
    isSuccess: false,
  });
  const [isLoading, setLoading] = useState<boolean>(false);

  const [isOpen, setOpen] = useState<boolean>(false);

  const router = useRouter();

  function handleModal() {
    setOpen(true);
    console.log(isOpen);
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInRequest>({
    resolver: zodResolver(SignInSchema),
  });

  const submit = async (model: SignInRequest) => {
    setLoading(true);
    const res = await signIn(model);

    if (res.isSuccess) {
      setFormState({
        ...formState,
        message: res.message,
        isSuccess: res.isSuccess,
      });

      router.push("dashboard");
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
    <div className="flex flex-col w-full h-full justify-center items-center">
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
            className="w-full text-sm px-4 py-2.5 bg-transparent block border border-zinc-800 text-zinc-50 rounded-md"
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
            type="text"
            placeholder="password"
            className="w-full text-sm px-4 py-2.5 bg-transparent block border border-zinc-800 text-zinc-50 rounded-md"
            {...register("password")}
          />
          {errors.password?.message && (
            <p className="text-sm mt-2 text-red-500">
              {errors.password?.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          isLoading={isLoading}
          size="regular"
          className="w-full border border-zinc-800"
        >
          Login
        </Button>

        <button
          type="button"
          className="text-sm font-medium text-blue-500 bg-transparent hover:bg-transparent hover:text-blue-400"
          onClick={handleModal}
        >
          Forgot Password?
        </button>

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

      <div className="w-full flex flex-col items-center justify-center gap-4">
        <div className="text-sm flex gap-2">
          <span>Create Account?</span>
          <Link href="signup" className=" text-blue-500 block">
            SignUp
          </Link>
        </div>
        <div className="text-sm flex gap-2">
          <Link href="forget-password" className=" text-blue-500 block">
            Forgot Password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
