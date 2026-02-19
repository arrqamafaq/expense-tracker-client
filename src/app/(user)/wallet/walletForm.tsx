import Button from "@/components/ui/button";
import { FormMessage } from "@/components/ui/feedback";
import { TextField } from "@/components/ui/field";
import { AddWallet, UpdateWallet } from "@/core/services/wallet/walletService";
import {
  AddWalletFormInput,
  AddWalletRequest,
  addWalletSchema,
} from "@/schema/wallet/addWalletSchema";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface Props {
  wallet?: AddWalletResponse; // only when editing
  onSaved: () => void;
}

const WalletForm = ({ wallet, onSaved }: Props) => {
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddWalletFormInput, unknown, AddWalletRequest>({
    resolver: zodResolver(addWalletSchema),
    defaultValues: wallet && {
      bankName: wallet.bankName,
      accountHolderName: wallet.accountHolderName,
      accountNumber: wallet.accountNumber,
      totalMoney: wallet.totalMoney.toString(),
    },
  });

  async function submit(data: AddWalletRequest) {
    const res = wallet
      ? await UpdateWallet(wallet.id, data)
      : await AddWallet(data);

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
        id="bankName"
        label="Bank name"
        placeholder="Bank of America"
        error={errors.bankName?.message}
        {...register("bankName")}
      />
      <TextField
        id="accountHolderName"
        label="Account holder's name"
        placeholder="John Carter"
        error={errors.accountHolderName?.message}
        {...register("accountHolderName")}
      />
      <div className="flex gap-4">
        <TextField
          id="accountNumber"
          label="Last 4 digits"
          inputMode="numeric"
          maxLength={4}
          placeholder="1052"
          error={errors.accountNumber?.message}
          {...register("accountNumber")}
        />
        <TextField
          id="totalMoney"
          label="Balance"
          inputMode="decimal"
          placeholder="1052.00"
          error={errors.totalMoney?.message}
          {...register("totalMoney")}
        />
      </div>

      {wallet && (
        <p className="text-sm text-muted">
          A change in balance is saved as an income or expense.
        </p>
      )}

      <FormMessage message={error} />

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        {wallet ? "Save changes" : "Add wallet"}
      </Button>
    </form>
  );
};

export default WalletForm;
