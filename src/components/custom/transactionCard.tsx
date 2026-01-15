import { LoanType, TransactionType } from "@/enums/enums";
import { cn } from "@/lib/cn";
import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";
import { IconDotsVertical } from "@tabler/icons-react";

const TransactionCard = ({
  transaction,
}: {
  transaction: TransactionBasicResponse;
}) => {
  const amountClass = "flex-1 font-semibold text-lg";
  const generalClass = "text-slate-300";
  const incomeClass = "text-green-500";
  const expenseClass = "text-red-500";

  const combinedClass =
    transaction.transactionType == TransactionType.Income ||
    transaction.loanType == LoanType.Borrowed
      ? `${incomeClass}`
      : transaction.transactionType == TransactionType.Expense ||
        transaction.loanType == LoanType.Lent
      ? `${expenseClass}`
      : `${generalClass}`;

  return (
    <div className="w-full flex items-center justify-between gap-4 px-6 py-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800">
      <div className="flex w-11 h-11 rounded-b-full items-center justify-center rounded-full bg-zinc-800  text-base">
        {transaction.transactionType == TransactionType.Income
          ? "I"
          : transaction.transactionType == TransactionType.Loan
          ? "L"
          : transaction.transactionType == TransactionType.Transfer
          ? "T"
          : "E"}
      </div>
      <div className="flex-1">
        <div className={cn(amountClass, combinedClass)}>
          {transaction.amount}
        </div>
        <div className="flex items-end gap-2">
          <div className="text-sm font-light text-slate-300 ">
            {TransactionType[transaction.transactionType]}
          </div>
          {transaction.loanType && (
            <div className="text-xs text-zinc-500">
              {LoanType[transaction.loanType]}
            </div>
          )}
        </div>
      </div>

      <div className="flex">
        <IconDotsVertical stroke={2} size={16} />
      </div>
    </div>
  );
};

export default TransactionCard;
