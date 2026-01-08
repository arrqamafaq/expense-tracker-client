"use client";

import Button from "@/components/ui/button";
import { signIn } from "@/core/services/auth/authService";
import { SignInRequest, SignInSchema } from "@/schema/auth/signinSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconLoader } from "@tabler/icons-react";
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

  const router = useRouter();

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

      //handle with cookies
      localStorage.setItem("expenseTrackerAuthToken", res.data.token);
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
    <form
      onSubmit={handleSubmit(submit)}
      className="bg-zinc-900 w-full max-w-sm p-6 rounded-md flex flex-col gap-8 items-center justify-center"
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

      {/* <button
        type="submit"
        disabled={isLoading}
        className="w-full px-4 py-2 rounded-xl hover:bg-zinc-700 bg-zinc-800 mt-4 flex justify-center items-center gap-2"
      >
        {isLoading && <IconLoader size={16} />}
        Login
      </button> */}

      <Button isLoading={isLoading}>Login</Button>

      <div className="w-full flex flex-col items-center justify-center gap-4">
        <Link href="signup" className="text-sm text-blue-500 block">
          Create Account? SignUp
        </Link>
        <Link href="forget-password" className="text-sm text-blue-500 block">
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

export default LoginForm;
