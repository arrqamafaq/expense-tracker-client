import Button from "@/components/ui/button";
import { FormMessage } from "@/components/ui/feedback";
import { TextField } from "@/components/ui/field";
import {
  AddIncome,
  UpdateIncome,
} from "@/core/services/transaction/incomeService";
import {
  AddIncomeFormInput,
  AddIncomeRequest,
  AddIncomeSchema,
} from "@/schema/income/addIncomeSchema";
import { IncomeResponse } from "@/schema/income/models/responseModels";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import WalletSelect from "./walletSelect";

interface Props {
  income?: IncomeResponse; // only when editing
  wallets: AddWalletResponse[];
  onSaved: () => void;
}

const IncomeForm = ({ income, wallets, onSaved }: Props) => {
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddIncomeFormInput, unknown, AddIncomeRequest>({
    resolver: zodResolver(AddIncomeSchema),
    defaultValues: {
      amount: income?.amount.toString() ?? "",
      incomeSource: income?.incomeSource ?? "",
      bankAccountId: income?.bankAccountId ?? "",
      notes: income?.notes ?? "",
    },
  });

  async function submit(data: AddIncomeRequest) {
    const res = income
      ? await UpdateIncome(income.transactionId, data)
      : await AddIncome(data);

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
        placeholder="1052.00"
        error={errors.amount?.message}
        {...register("amount")}
      />
      <WalletSelect
        id="bankAccountId"
        label="Wallet"
        wallets={wallets}
        error={errors.bankAccountId?.message}
        {...register("bankAccountId")}
      />
      <TextField
        id="incomeSource"
        label="Income source"
        placeholder="Freelance"
        error={errors.incomeSource?.message}
        {...register("incomeSource")}
      />
      <TextField
        id="notes"
        label="Note (optional)"
        error={errors.notes?.message}
        {...register("notes")}
      />

      <FormMessage message={error} />

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        {income ? "Save changes" : "Add income"}
      </Button>
    </form>
  );
};

export default IncomeForm;
