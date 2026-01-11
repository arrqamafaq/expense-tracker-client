import { FormStateType } from "@/app/(auth)/login/loginForm";
import Button from "@/components/ui/button";
import { AddLoan } from "@/core/services/transaction/loanService";
import { GetWallets } from "@/core/services/wallet/walletService";
import { LoanType } from "@/enums/enums";
import { getEnumKeyValue } from "@/lib/enumToArray";
import { AddLoanSchema } from "@/schema/loan/addLoanSchema";
import {
  AddLoanFormInput,
  AddLoanRequest,
} from "@/schema/loan/models/requestModels";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const LoanForm = () => {
  const [formState, setFormState] = useState<FormStateType>({
    isSuccess: false,
    message: "",
  });

  const [isLoading, setLoading] = useState<boolean>(false);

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

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<AddLoanFormInput, unknown, AddLoanRequest>({
    resolver: zodResolver(AddLoanSchema),
  });

  async function Submit(data: AddLoanRequest) {
    setLoading(true);

    const formData = new FormData();
    formData.append("amount", data.amount.toString());
    formData.append("bankAccountId", data.bankAccountId.toString());
    formData.append("fullName", data.fullName.toString());
    formData.append(
      "dueDate",
      data.dueDate ? new Date(data.dueDate).toISOString() : ""
    );
    formData.append("loanDate", new Date(data.loanDate).toISOString());
    formData.append("loanType", data.loanType.toString());
    formData.append("notes", data.notes?.toString() || "");
    formData.append("attachmentFile", data.attachmentFile);

    const res = await AddLoan(formData);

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
        <label className="block mb-2 text-base" htmlFor="bankAccountId">
          Select Wallet
        </label>

        <select
          id="bankAccountId"
          className="w-full text-sm px-2 py-1.5 bg-zinc-950 block border-2 border-zinc-500 text-zinc-50 rounded-md"
          {...register("bankAccountId")}
        >
          {/* <option disabled>Select option</option> */}
          {wallets.map((item, index) => (
            <option value={item.id} key={index}>
              {item.bankName} (**** {item.accountNumber})
            </option>
          ))}
        </select>
        {errors.bankAccountId?.message && (
          <p className="text-xs p-1 text-red-500">
            {errors.bankAccountId.message}
          </p>
        )}
      </div>

      <div className="flex justify-between w-full gap-2">
        <div className="w-full">
          <label className="block mb-2 text-base" htmlFor="loanType">
            Select Loan Type
          </label>
          <select
            id="loanType"
            className="w-full text-sm px-2 py-1.5 bg-zinc-950 block border-2 border-zinc-500 text-zinc-50 rounded-md"
            {...register("loanType", { valueAsNumber: true })}
          >
            <option value="" disabled>
              Select option
            </option>

            {getEnumKeyValue(LoanType).map((type) => (
              <option key={type.key} value={type.key}>
                {type.value as React.ReactNode}
              </option>
            ))}
          </select>
          {errors.loanType?.message && (
            <p className="text-xs p-1 text-red-500">
              {errors.loanType?.message}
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
      </div>

      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="fullName">
          Name
        </label>
        <input
          id="fullName"
          type="text"
          placeholder="John Carter .."
          className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
          {...register("fullName")}
        />
        {errors.fullName?.message && (
          <p className="text-xs p-1 text-red-500">{errors.fullName?.message}</p>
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

      <div className="flex gap-2 w-full justify-between">
        <div className="w-full">
          <label className="block mb-2 text-base" htmlFor="loanDate">
            Loan Date
          </label>
          <input
            id="loanDate"
            type="date"
            placeholder="27-03-2025"
            className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
            {...register("loanDate")}
          />
          {errors.loanDate?.message && (
            <p className="text-xs p-1 text-red-500">
              {errors.loanDate?.message}
            </p>
          )}
        </div>
        <div className="w-full">
          <label className="block mb-2 text-base" htmlFor="dueDate">
            Due Date
          </label>
          <input
            id="dueDate"
            type="date"
            placeholder="Client UX project..."
            className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
            {...register("dueDate")}
          />
          {errors.dueDate?.message && (
            <p className="text-xs p-1 text-red-500">
              {errors.dueDate?.message}
            </p>
          )}
        </div>
      </div>

      <div className="w-full">
        <label className="block mb-2 text-base" htmlFor="attachmentFile">
          Attachment File
        </label>
        <input
          id="attachmentFile"
          type="file"
          placeholder="Client UX project..."
          className="w-full text-sm px-2 py-1.5 bg-transparent block border-2 border-zinc-500 text-zinc-50 rounded-md"
          {...register("attachmentFile")}
        />
        {errors.attachmentFile?.message && (
          <p className="text-xs p-1 text-red-500">
            {errors.attachmentFile?.message?.toString()}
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
  );
};

export default LoanForm;
