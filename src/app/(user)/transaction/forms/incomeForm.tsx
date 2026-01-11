import { FormStateType } from "@/app/(auth)/login/loginForm";
import Button from "@/components/ui/button";
import { AddIncome } from "@/core/services/transaction/incomeService";
import { GetWallets } from "@/core/services/wallet/walletService";
import { AddIncomeSchema } from "@/schema/income/addIncomeSchema";
import {
  AddIncomeFormInput,
  AddIncomeRequest,
} from "@/schema/income/models/requestModels";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const IncomeForm = () => {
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
  } = useForm<AddIncomeFormInput, unknown, AddIncomeRequest>({
    resolver: zodResolver(AddIncomeSchema),
  });

  async function Submit(data: AddIncomeRequest) {
    setLoading(true);
    const res = await AddIncome(data);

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
        <label className="block mb-2 text-base" htmlFor="BankAccountId">
          Select Wallet
        </label>

        <select
          id="BankAccountId"
          className="w-full text-sm px-2 py-1.5 bg-zinc-950 block border-2 border-zinc-500 text-zinc-50 rounded-md"
          {...register("BankAccountId")}
        >
          {/* <option disabled>Select option</option> */}
          {wallets.map((item, index) => (
            <option value={item.id} key={index}>
              {item.bankName} (**** **** **** {item.accountNumber})
            </option>
          ))}
        </select>
        {errors.BankAccountId?.message && (
          <p className="text-xs p-1 text-red-500">
            {errors.BankAccountId.message}
          </p>
        )}
      </div>

      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="amount">
          Amount
        </label>
        <input
          id="amount"
          type="text"
          inputMode="decimal"
          placeholder="1052.00"
          className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
          {...register("amount")}
        />
        {errors.amount?.message && (
          <p className="text-xs p-1 text-red-500">{errors.amount?.message}</p>
        )}
      </div>

      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="IncomeSource">
          Income Source
        </label>
        <input
          id="IncomeSource"
          type="text"
          placeholder="Freelance .."
          className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
          {...register("IncomeSource")}
        />
        {errors.IncomeSource?.message && (
          <p className="text-xs p-1 text-red-500">
            {errors.IncomeSource?.message}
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
          placeholder="Client UX project..."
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

export default IncomeForm;
