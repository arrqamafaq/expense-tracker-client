"use client";

import ExpenseForm from "@/app/(user)/transaction/forms/expenseForm";
import IncomeForm from "@/app/(user)/transaction/forms/incomeForm";
import LoanForm from "@/app/(user)/transaction/forms/loanForm";
import TransferForm from "@/app/(user)/transaction/forms/transferForm";
import { GetAllCategories } from "@/core/services/category/categoryService";
import { GetExpense } from "@/core/services/transaction/expenseService";
import { GetIncome } from "@/core/services/transaction/incomeService";
import { GetLoan } from "@/core/services/transaction/loanService";
import { GetTransfer } from "@/core/services/transaction/transferService";
import { GetWallets } from "@/core/services/wallet/walletService";
import { TransactionType } from "@/enums/enums";
import useFetch from "@/hooks/use-fetch";
import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";
import { useCallback, useState } from "react";
import { ErrorState, Loading } from "../ui/feedback";
import Modal from "../ui/modal";
import Segmented from "../ui/segmented";

const types = [
  { label: "Expense", value: TransactionType.Expense },
  { label: "Income", value: TransactionType.Income },
  { label: "Transfer", value: TransactionType.Transfer },
  { label: "Loan", value: TransactionType.Loan },
];

interface ModalProps {
  transaction?: TransactionBasicResponse; // only when editing
  onClose: () => void;
  onSaved: () => void;
}

const TransactionModal = ({ transaction, onClose, onSaved }: ModalProps) => {
  const [type, setType] = useState<TransactionType>(
    transaction?.transactionType ?? TransactionType.Expense,
  );

  return (
    <Modal
      title={transaction ? "Edit transaction" : "Add transaction"}
      onClose={onClose}
    >
      {!transaction && (
        <Segmented
          label="Transaction type"
          options={types}
          value={type}
          onChange={setType}
          className="mb-5"
        />
      )}
      <TransactionForm type={type} id={transaction?.id} onSaved={onSaved} />
    </Modal>
  );
};

// full details of the transaction, res is null when adding a new one
async function getDetails(type: TransactionType, id?: string) {
  switch (type) {
    case TransactionType.Expense:
      return { type, res: id ? await GetExpense(id) : null } as const;
    case TransactionType.Income:
      return { type, res: id ? await GetIncome(id) : null } as const;
    case TransactionType.Transfer:
      return { type, res: id ? await GetTransfer(id) : null } as const;
    case TransactionType.Loan:
      return { type, res: id ? await GetLoan(id) : null } as const;
  }
}

interface FormProps {
  type: TransactionType;
  id?: string;
  onSaved: () => void;
}

// selects need their options before the form is rendered, so everything is loaded first
const TransactionForm = ({ type, id, onSaved }: FormProps) => {
  const wallets = useFetch(GetWallets);
  const categories = useFetch(GetAllCategories);
  const details = useFetch(
    useCallback(async () => {
      const data = await getDetails(type, id);
      if (data.res && !data.res.isSuccess) return data.res;

      return { isSuccess: true, statusCode: 200, message: "", data } as const;
    }, [type, id]),
  );

  const error = wallets.error ?? categories.error ?? details.error;

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => {
          wallets.reload();
          categories.reload();
          details.reload();
        }}
      />
    );
  }

  // details of the previous type stay till the new one is loaded
  if (!wallets.data || !categories.data || details.data?.type !== type) {
    return <Loading />;
  }

  const { data } = details;

  switch (data.type) {
    case TransactionType.Expense:
      return (
        <ExpenseForm
          expense={data.res?.data ?? undefined}
          wallets={wallets.data}
          categories={categories.data}
          onSaved={onSaved}
        />
      );
    case TransactionType.Income:
      return (
        <IncomeForm
          income={data.res?.data ?? undefined}
          wallets={wallets.data}
          onSaved={onSaved}
        />
      );
    case TransactionType.Transfer:
      return (
        <TransferForm
          transfer={data.res?.data ?? undefined}
          wallets={wallets.data}
          onSaved={onSaved}
        />
      );
    case TransactionType.Loan:
      return (
        <LoanForm
          loan={data.res?.data ?? undefined}
          wallets={wallets.data}
          onSaved={onSaved}
        />
      );
  }
};

export default TransactionModal;
