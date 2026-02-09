import Button from "@/components/ui/button";
import { FormMessage } from "@/components/ui/feedback";
import { SelectField, TextField } from "@/components/ui/field";
import {
  AddLoan,
  GetLoanAttachment,
  UpdateLoan,
} from "@/core/services/transaction/loanService";
import { LoanType } from "@/enums/enums";
import { getEnumOptions } from "@/lib/enumToArray";
import {
  AddLoanFormInput,
  AddLoanRequest,
  AddLoanSchema,
} from "@/schema/loan/addLoanSchema";
import { LoanResponse } from "@/schema/loan/models/responseModels";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import WalletSelect from "./walletSelect";

interface Props {
  loan?: LoanResponse; // only when editing
  wallets: AddWalletResponse[];
  onSaved: () => void;
}

// date input needs yyyy-mm-dd, dates are saved as UTC midnight
const toDateInput = (date?: string | null) => date?.slice(0, 10) ?? "";

const LoanForm = ({ loan, wallets, onSaved }: Props) => {
  const [error, setError] = useState<string | null>(null);
  const [isDownloading, setDownloading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddLoanFormInput, unknown, AddLoanRequest>({
    resolver: zodResolver(AddLoanSchema),
    defaultValues: {
      amount: loan?.amount.toString() ?? "",
      fullName: loan?.fullName ?? "",
      bankAccountId: loan?.bankAccountId ?? "",
      loanType: loan?.loanType.toString() ?? "",
      loanDate: toDateInput(loan?.loanDate),
      dueDate: toDateInput(loan?.dueDate),
      notes: loan?.notes ?? "",
    },
  });

  async function submit(data: AddLoanRequest) {
    const res = loan
      ? await UpdateLoan(loan.transactionId, data)
      : await AddLoan(data);

    if (res.isSuccess) {
      onSaved();
    } else {
      setError(res.problemDetails.title);
    }
  }

  async function download(transactionId: string) {
    setDownloading(true);
    const file = await GetLoanAttachment(transactionId);
    setDownloading(false);

    if (!file) {
      setError("Failed to download the attachment");
      return;
    }

    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = `loan-attachment.${file.type.split("/")[1]}`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="flex flex-col gap-5"
    >
      <div className="flex gap-4">
        <SelectField
          id="loanType"
          label="Loan type"
          error={errors.loanType?.message}
          {...register("loanType")}
        >
          <option value="">Select type</option>
          {getEnumOptions<LoanType>(LoanType).map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </SelectField>
        <TextField
          id="amount"
          label="Amount"
          inputMode="decimal"
          placeholder="1052.00"
          error={errors.amount?.message}
          {...register("amount")}
        />
      </div>
      <TextField
        id="fullName"
        label="Lent to or borrowed from"
        placeholder="John Carter"
        error={errors.fullName?.message}
        {...register("fullName")}
      />
      <WalletSelect
        id="bankAccountId"
        label="Wallet"
        wallets={wallets}
        error={errors.bankAccountId?.message}
        {...register("bankAccountId")}
      />
      <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
        <TextField
          id="loanDate"
          label="Loan date"
          type="date"
          error={errors.loanDate?.message}
          {...register("loanDate")}
        />
        <TextField
          id="dueDate"
          label="Due date (optional)"
          type="date"
          error={errors.dueDate?.message}
          {...register("dueDate")}
        />
      </div>
      <TextField
        id="notes"
        label="Note (optional)"
        error={errors.notes?.message}
        {...register("notes")}
      />
      <div>
        <TextField
          id="attachmentFile"
          label={
            loan?.fileId
              ? "Replace attachment (optional)"
              : "Attachment (optional, PNG, JPG or PDF under 250KB)"
          }
          type="file"
          accept="image/png,image/jpeg,application/pdf"
          error={errors.attachmentFile?.message}
          {...register("attachmentFile")}
        />
        {loan?.fileId && (
          <Button
            type="button"
            variant="secondary"
            size="small"
            className="mt-2"
            isLoading={isDownloading}
            onClick={() => download(loan.transactionId)}
          >
            Download attachment
          </Button>
        )}
      </div>

      <FormMessage message={error} />

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        {loan ? "Save changes" : "Add loan"}
      </Button>
    </form>
  );
};

export default LoanForm;
