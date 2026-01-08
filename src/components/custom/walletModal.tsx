import React, { useState } from "react";
import Modal from "../ui/modal";
import Button from "../ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormStateType } from "@/app/auth/login/loginForm";
import {
  AddWalletRequest,
  addWalletSchema,
} from "@/schema/wallet/addWalletSchema";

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
    formState: { errors },
  } = useForm<AddWalletRequest>({ resolver: zodResolver(addWalletSchema) });

  function AddWallet(data: AddWalletRequest) {
    console.log(data);
    setLoading(true);
  }

  return (
    <div className="max-w-xl">
      <Modal title="Add Wallet" button>
        <form
          onSubmit={handleSubmit(AddWallet)}
          className="w-full flex flex-col gap-8 items-center justify-center mt-5"
        >
          <div className="w-full">
            <label className="block mb-2 text-base" htmlFor="bankName">
              Bank Name
            </label>
            <input
              id="bankName"
              className="w-full text-md px-4 py-3 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
              type="text"
              placeholder="Bank Of America"
              {...register("bankName")}
            />
            {errors.bankName?.message && (
              <p className="text-sm mt-2 text-red-500">
                {errors.bankName.message}
              </p>
            )}
          </div>

          <div className="w-full">
            <label className="block mb-2 text-base" htmlFor="accountHolderName">
              Account Holder&apos;s Name
            </label>
            <input
              type="text"
              placeholder="John Carter"
              className="w-full text-md px-4 py-3 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
              {...register("accountHolderName")}
            />
            {errors.accountHolderName?.message && (
              <p className="text-sm mt-2 text-red-500">
                {errors.accountHolderName?.message}
              </p>
            )}
          </div>

          <div className="w-full">
            <label className="block mb-2 text-base" htmlFor="accountNumber">
              Account Number
            </label>
            <input
              type="number"
              placeholder="2541 2563 2145 6588"
              className="w-full text-md px-4 py-3 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
              {...register("accountNumber")}
            />
            {errors.accountNumber?.message && (
              <p className="text-sm mt-2 text-red-500">
                {errors.accountNumber?.message}
              </p>
            )}
          </div>

          <div className="w-full">
            <label className="block mb-2 text-base" htmlFor="totalMoney">
              Balance
            </label>
            <input
              type="number"
              placeholder="1052.00 USD"
              className="w-full text-md px-4 py-3 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
              {...register("totalMoney")}
            />
            {errors.totalMoney?.message && (
              <p className="text-sm mt-2 text-red-500">
                {errors.totalMoney?.message}
              </p>
            )}
          </div>

          <Button
            variant="secondary"
            size="regular"
            shape="rounded"
            className="w-full"
            type="submit"
            isLoading={isLoading}
          >
            Add
          </Button>

          {/* 
          <button
            type="submit"
            // disabled={isLoading}
            className="w-full px-4 py-2 rounded-xl hover:bg-zinc-700 bg-zinc-800 mt-4 flex justify-center items-center gap-2"
          >
            {/* {isLoading && <IconLoader size={16} />} }
            Login
          </button> */}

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
      </Modal>
    </div>
  );
};

export default WalletModal;
