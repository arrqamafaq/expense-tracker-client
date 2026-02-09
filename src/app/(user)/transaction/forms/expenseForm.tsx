import Button from "@/components/ui/button";
import { FormMessage } from "@/components/ui/feedback";
import { SelectField, TextField } from "@/components/ui/field";
import {
  AddExpense,
  UpdateExpense,
} from "@/core/services/transaction/expenseService";
import { AddCategoryResponse } from "@/schema/category/models/responseModels";
import {
  AddExpenseFormInput,
  AddExpenseRequest,
  AddExpenseSchema,
} from "@/schema/expense/addExpenseSchema";
import { ExpenseResponse } from "@/schema/expense/models/responseModels";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import WalletSelect from "./walletSelect";

interface Props {
  expense?: ExpenseResponse; // only when editing
  wallets: AddWalletResponse[];
  categories: AddCategoryResponse[];
  onSaved: () => void;
}

const ExpenseForm = ({ expense, wallets, categories, onSaved }: Props) => {
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddExpenseFormInput, unknown, AddExpenseRequest>({
    resolver: zodResolver(AddExpenseSchema),
    defaultValues: {
      amount: expense?.amount.toString() ?? "",
      description: expense?.description ?? "",
      categoryId: expense?.categoryId ?? "",
      bankAccountId: expense?.bankAccountId ?? "",
      notes: expense?.notes ?? "",
    },
  });

  // an old expense can have a category which is deleted now
  const isCategoryDeleted =
    expense && !categories.some((item) => item.id === expense.categoryId);

  async function submit(data: AddExpenseRequest) {
    const res = expense
      ? await UpdateExpense(expense.transactionId, data)
      : await AddExpense(data);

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
        id="amount"
        label="Amount"
        inputMode="decimal"
        placeholder="20.50"
        error={errors.amount?.message}
        {...register("amount")}
      />
      <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
        <SelectField
          id="categoryId"
          label="Category"
          error={errors.categoryId?.message}
          {...register("categoryId")}
        >
          <option value="">Select category</option>
          {isCategoryDeleted && (
            <option value={expense.categoryId}>
              {expense.categoryIcon} {expense.categoryName} (deleted)
            </option>
          )}
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.icon} {item.name}
            </option>
          ))}
        </SelectField>
        <WalletSelect
          id="bankAccountId"
          label="Wallet"
          wallets={wallets}
          error={errors.bankAccountId?.message}
          {...register("bankAccountId")}
        />
      </div>
      <TextField
        id="description"
        label="Description"
        placeholder="Bus to school"
        error={errors.description?.message}
        {...register("description")}
      />
      <TextField
        id="notes"
        label="Note (optional)"
        error={errors.notes?.message}
        {...register("notes")}
      />

      <FormMessage message={error} />

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        {expense ? "Save changes" : "Add expense"}
      </Button>
    </form>
  );
};

export default ExpenseForm;
