"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormStateType } from "@/app/(auth)/login/loginForm";
import Button from "@/components/ui/button";
import {
  AddCategoryFormInput,
  AddCategoryRequest,
} from "@/schema/category/models/requestModels";
import { AddCategorySchema } from "@/schema/category/addCategorySchema";
import { AddCategory } from "@/core/services/category/categoryService";

const CategoryForm = () => {
  const [formState, setFormState] = useState<FormStateType>({
    message: "",
    isSuccess: false,
  });

  const [isLoading, setLoading] = useState<boolean>(false);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<
    AddCategoryFormInput, // INPUT (strings)
    unknown,
    AddCategoryRequest // OUTPUT (numbers after transform)
  >({
    resolver: zodResolver(AddCategorySchema),
  });

  async function Submit(data: AddCategoryRequest) {
    setLoading(true);
    const res = await AddCategory(data);

    if (res.isSuccess) {
      setLoading(false);
      reset();
      setFormState({ message: res.message, isSuccess: true });
    } else {
      setLoading(false);
      setFormState({ message: res.problemDetails.title, isSuccess: false });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(Submit)}
      className="w-full flex flex-col gap-8 items-center justify-center mt-5"
    >
      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="name">
          Category Name
        </label>
        <input
          id="name"
          className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
          type="text"
          placeholder="Gym..."
          {...register("name")}
        />
        {errors.name?.message && (
          <p className="text-xs p-1 text-red-500">{errors.name?.message}</p>
        )}
      </div>

      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="icon">
          Icon
        </label>
        <input
          id="icon"
          type="text"
          placeholder="Use Emoji 🤷‍♂️"
          className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
          {...register("icon")}
        />
        {errors.icon?.message && (
          <p className="text-xs p-1 text-red-500">{errors.icon?.message}</p>
        )}
      </div>

      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="limit">
          Monthly Limit
        </label>
        <input
          id="limit"
          type="text"
          inputMode="decimal"
          placeholder="500.00"
          className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
          {...register("limit")}
        />
        {errors.limit?.message && (
          <p className="text-xs p-1 text-red-500">{errors.limit?.message}</p>
        )}
      </div>

      <Button
        variant="secondary"
        size="small"
        shape="rounded"
        className="w-full"
        type="submit"
        isLoading={isLoading}
      >
        Add
      </Button>

      {!formState.isSuccess && formState.message && (
        <p
          className={`w-full text-center text-xs p-1 px-4 py-2 bg-red-100 rounded-lg opacity-90 text-red-500`}
        >
          {formState.message}
        </p>
      )}
      {formState.isSuccess && formState.message && (
        <p
          className={`w-full text-center text-xs p-1 px-4 py-2 rounded-lg bg-green-100 opacity-90 text-green-500`}
        >
          {formState.message}
        </p>
      )}
    </form>
  );
};

export default CategoryForm;
