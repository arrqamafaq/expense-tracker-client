import Button from "@/components/ui/button";
import { FormMessage } from "@/components/ui/feedback";
import { TextField } from "@/components/ui/field";
import {
  AddCategory,
  UpdateCategory,
} from "@/core/services/category/categoryService";
import { AddCategorySchema } from "@/schema/category/addCategorySchema";
import {
  AddCategoryFormInput,
  AddCategoryRequest,
} from "@/schema/category/models/requestModels";
import { AddCategoryResponse } from "@/schema/category/models/responseModels";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface Props {
  category?: AddCategoryResponse; // only when editing
  onSaved: () => void;
}

const CategoryForm = ({ category, onSaved }: Props) => {
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddCategoryFormInput, unknown, AddCategoryRequest>({
    resolver: zodResolver(AddCategorySchema),
    defaultValues: {
      name: category?.name ?? "",
      icon: category?.icon ?? "",
      limit: category?.limit ? category.limit.toString() : "",
    },
  });

  async function submit(data: AddCategoryRequest) {
    const res = category
      ? await UpdateCategory(category.id, data)
      : await AddCategory(data);

    if (res.isSuccess) {
      onSaved();
    } else {
      setError(res.problemDetails.title);
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="flex flex-col gap-5"
    >
      <TextField
        id="name"
        label="Name"
        placeholder="Gym"
        error={errors.name?.message}
        {...register("name")}
      />
      <div className="flex gap-4">
        <TextField
          id="icon"
          label="Icon (emoji)"
          placeholder="💪"
          error={errors.icon?.message}
          {...register("icon")}
        />
        <TextField
          id="limit"
          label="Monthly limit (optional)"
          inputMode="decimal"
          placeholder="500.00"
          error={errors.limit?.message}
          {...register("limit")}
        />
      </div>

      <FormMessage message={error} />

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        {category ? "Save changes" : "Add category"}
      </Button>
    </form>
  );
};

export default CategoryForm;
