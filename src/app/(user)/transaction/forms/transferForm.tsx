import Button from "@/components/ui/button";
import { FormMessage } from "@/components/ui/feedback";
import { TextField } from "@/components/ui/field";
import {
  AddTransfer,
  UpdateTransfer,
} from "@/core/services/transaction/transferService";
import {
  AddTransferFormInput,
  AddTransferRequest,
  AddTransferSchema,
} from "@/schema/transfer/addTransferSchema";
import { TransferResponse } from "@/schema/transfer/models/responseModels";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import WalletSelect from "./walletSelect";

interface Props {
  transfer?: TransferResponse; // only when editing
  wallets: AddWalletResponse[];
  onSaved: () => void;
}

const TransferForm = ({ transfer, wallets, onSaved }: Props) => {
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddTransferFormInput, unknown, AddTransferRequest>({
    resolver: zodResolver(AddTransferSchema),
    defaultValues: {
      amount: transfer?.amount.toString() ?? "",
      description: transfer?.description ?? "",
      fromId: transfer?.fromId ?? "",
      toId: transfer?.toId ?? "",
      notes: transfer?.notes ?? "",
    },
  });

  async function submit(data: AddTransferRequest) {
    const res = transfer
      ? await UpdateTransfer(transfer.transactionId, data)
      : await AddTransfer(data);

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
        placeholder="200.00"
        error={errors.amount?.message}
        {...register("amount")}
      />
      <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
        <WalletSelect
          id="fromId"
          label="From"
          wallets={wallets}
          error={errors.fromId?.message}
          {...register("fromId")}
        />
        <WalletSelect
          id="toId"
          label="To"
          wallets={wallets}
          error={errors.toId?.message}
          {...register("toId")}
        />
      </div>
      <TextField
        id="description"
        label="Description"
        placeholder="Cash withdrawal"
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
        {transfer ? "Save changes" : "Add transfer"}
      </Button>
    </form>
  );
};

export default TransferForm;
