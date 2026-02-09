import { LoanType, TransactionType } from "@/enums/enums";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format";
import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";
import {
  IconArrowDownLeft,
  IconArrowsExchange,
  IconArrowUpRight,
} from "@tabler/icons-react";

interface Props {
  transaction: TransactionBasicResponse;
  children?: React.ReactNode; // actions
}

// 1 = money in, -1 = money out, 0 = moved between own wallets
function getDirection({ transactionType, loanType }: TransactionBasicResponse) {
  if (transactionType === TransactionType.Transfer) return 0;

  return transactionType === TransactionType.Income ||
    loanType === LoanType.Borrowed
    ? 1
    : -1;
}

const TransactionRow = ({ transaction, children }: Props) => {
  const direction = getDirection(transaction);
  const Icon =
    direction === 0
      ? IconArrowsExchange
      : direction === 1
        ? IconArrowDownLeft
        : IconArrowUpRight;

  const kind =
    transaction.categoryName ??
    (transaction.loanType
      ? LoanType[transaction.loanType]
      : TransactionType[transaction.transactionType]);

  return (
    <li
      className={cn(
        "flex items-center gap-3 py-2.5 pl-4",
        children ? "pr-2" : "pr-4",
      )}
    >
      <span
        aria-hidden
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sunken text-base text-muted"
      >
        {transaction.categoryIcon ?? <Icon size={18} />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{transaction.description}</p>
        <p className="truncate text-sm text-muted">
          {kind}, {transaction.bankName}
          {transaction.notes && `. ${transaction.notes}`}
        </p>
      </div>
      <p
        className={cn(
          "shrink-0 font-medium tabular-nums",
          direction === 1 && "text-accent",
          direction === -1 && "text-danger",
        )}
      >
        {direction === 1 && "+"}
        {direction === -1 && "−"}
        {formatMoney(transaction.amount)}
      </p>
      {children}
    </li>
  );
};

export default TransactionRow;
