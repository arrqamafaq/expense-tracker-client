import { useState } from "react";
import Modal from "../ui/modal";
import Button from "../ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormStateType } from "@/app/auth/login/loginForm";

import {
  AddWalletFormInput,
  AddWalletRequest,
  addWalletSchema,
} from "@/schema/wallet/addWalletSchema";
import { AddWallet } from "@/core/services/wallet/walletService";

const WalletModal = () => {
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
    AddWalletFormInput, // INPUT (strings)
    unknown,
    AddWalletRequest // OUTPUT (numbers after transform)
  >({
    resolver: zodResolver(addWalletSchema),
  });

  async function Submit(data: AddWalletRequest) {
    console.log(data);
    setLoading(true);
    const res = await AddWallet(data);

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
    <div className="max-w-xl">
      <Modal title="Add Wallet" button>
        <form
          onSubmit={handleSubmit(Submit)}
          className="w-full flex flex-col gap-8 items-center justify-center mt-5"
        >
          <div className="w-full">
            <label className="block mb-2 text-base" htmlFor="bankName">
              Bank Name
            </label>
            <input
              id="bankName"
              className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
              type="text"
              placeholder="Bank Of America"
              {...register("bankName")}
            />
            {errors.bankName?.message && (
              <p className="text-xs p-1 text-red-500">
                {errors.bankName.message}
              </p>
            )}
          </div>

          <div className="w-full">
            <label className="block mb-2 text-base" htmlFor="accountHolderName">
              Account Holder&apos;s Name
            </label>
            <input
              id="accountHolderName"
              type="text"
              placeholder="John Carter"
              className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
              {...register("accountHolderName")}
            />
            {errors.accountHolderName?.message && (
              <p className="text-xs p-1 text-red-500">
                {errors.accountHolderName?.message}
              </p>
            )}
          </div>

          <div className="w-full">
            <label className="block mb-2 text-base" htmlFor="accountNumber">
              Account Number
            </label>
            <input
              id="accountNumber"
              type="number"
              placeholder="Enter last 4 digits only"
              className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
              {...register("accountNumber")}
            />
            {errors.accountNumber?.message && (
              <p className="text-xs p-1 text-red-500">
                {errors.accountNumber?.message}
              </p>
            )}
          </div>

          <div className="w-full">
            <label className="block mb-2 text-base" htmlFor="totalMoney">
              Balance
            </label>
            <input
              id="totalMoney"
              type="text"
              inputMode="decimal"
              placeholder="1052.00"
              className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
              {...register("totalMoney")}
            />
            {errors.totalMoney?.message && (
              <p className="text-xs p-1 text-red-500">
                {errors.totalMoney?.message}
              </p>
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
      </Modal>
    </div>
  );
};

export default WalletModal;
