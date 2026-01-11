import { FormStateType } from "@/app/(auth)/login/loginForm";
import Button from "@/components/ui/button";
import { AddTransfer } from "@/core/services/transaction/transferService";
import { GetWallets } from "@/core/services/wallet/walletService";
import { AddTransferSchema } from "@/schema/transfer/addTransferSchema";
import {
  AddTransferFormInput,
  AddTransferRequest,
} from "@/schema/transfer/models/requestModels";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const TransferForm = () => {
  const [formState, setFormState] = useState<FormStateType>({
    isSuccess: false,
    message: "",
  });
  const [wallets, setWallets] = useState<AddWalletResponse[]>([]);

  useEffect(() => {
    const fetchWallets = async () => {
      const data = await GetWallets();

      if (data.isSuccess) {
        setWallets(data.data);
      }
    };

    fetchWallets();
  }, []);

  const [isLoading, setLoading] = useState<boolean>(false);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<AddTransferFormInput, unknown, AddTransferRequest>({
    resolver: zodResolver(AddTransferSchema),
  });

  async function Submit(data: AddTransferRequest) {
    setLoading(true);
    if (data.fromId === data.toId) {
      setFormState({
        message: "can't transfer to same account",
        isSuccess: false,
      });
      setLoading(false);
      return;
    }

    const res = await AddTransfer(data);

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
      <div className="flex w-full gap-1">
        <div className="w-full">
          <label className="block mb-2 text-base" htmlFor="fromId">
            Select From Wallet
          </label>

          <select
            id="fromId"
            className="w-full text-sm px-2 py-1.5 bg-zinc-950 block border-2 border-zinc-500 text-zinc-50 rounded-md"
            {...register("fromId")}
          >
            <option disabled value="">
              Select option
            </option>
            {wallets.map((item, index) => (
              <option value={item.id} key={index}>
                {item.bankName} (**** {item.accountNumber})
              </option>
            ))}
          </select>
          {errors.fromId?.message && (
            <p className="text-xs p-1 text-red-500">{errors.fromId?.message}</p>
          )}
        </div>
        <div className="w-full">
          <label className="block mb-2 text-base" htmlFor="toId">
            Select To Wallet
          </label>

          <select
            id="toId"
            className="w-full text-sm px-2 py-1.5 bg-zinc-950 block border-2 border-zinc-500 text-zinc-50 rounded-md"
            {...register("toId")}
          >
            <option disabled value="">
              Select option
            </option>
            {wallets.map((item, index) => (
              <option value={item.id} key={index}>
                {item.bankName} (**** {item.accountNumber})
              </option>
            ))}
          </select>
          {errors.toId?.message && (
            <p className="text-xs p-1 text-red-500">{errors.toId?.message}</p>
          )}
        </div>
      </div>

      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="amount">
          Amount
        </label>
        <input
          id="amount"
          type="text"
          inputMode="decimal"
          placeholder="20.05"
          className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
          {...register("amount")}
        />
        {errors.amount?.message && (
          <p className="text-xs p-1 text-red-500">{errors.amount?.message}</p>
        )}
      </div>

      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="description">
          Description
        </label>
        <input
          id="description"
          type="text"
          placeholder="Took bus to school.."
          className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
          {...register("description")}
        />
        {errors.description?.message && (
          <p className="text-xs p-1 text-red-500">
            {errors.description?.message}
          </p>
        )}
      </div>

      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="notes">
          Note
        </label>
        <input
          id="notes"
          type="text"
          placeholder="Could'nt take a walk due to rain"
          className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
          {...register("notes")}
        />
        {errors.notes?.message && (
          <p className="text-xs p-1 text-red-500">{errors.notes?.message}</p>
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

export default TransferForm;
