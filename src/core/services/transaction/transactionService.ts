import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { TransactionType } from "@/enums/enums";
import { apiClient } from "@/lib/axios";
import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";

const typeUrls: Record<TransactionType, string> = {
  [TransactionType.Income]: api_Urls.addIncome,
  [TransactionType.Expense]: api_Urls.addExpense,
  [TransactionType.Transfer]: api_Urls.addTransfer,
  [TransactionType.Loan]: api_Urls.addLoan,
};

// latest first
export const GetAllTransactions = async (): Promise<
  Result<TransactionBasicResponse[]>
> => {
  const res = await apiClient.get<Result<TransactionBasicResponse[]>>(
    api_Urls.getTransactions,
  );

  return res.data;
};

export const DeleteTransaction = async (
  transaction: TransactionBasicResponse,
): Promise<Result<string>> => {
  const res = await apiClient.delete<Result<string>>(
    `${typeUrls[transaction.transactionType]}/${transaction.id}`,
  );

  return res.data;
};
