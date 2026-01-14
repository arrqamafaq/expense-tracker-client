import TransactionCard from "./transactionCard";
import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";

export const GroupedTransactions = ({
  transaction,
}: {
  transaction: TransactionBasicResponse;
}) => {
  return (
    <div className="w-full">
      <div>7 Dec, 2025</div>
      <div>
        <TransactionCard transaction={transaction} />
      </div>
    </div>
  );
};

export default GroupedTransactions;
