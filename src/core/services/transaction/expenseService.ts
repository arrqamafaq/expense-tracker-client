import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { AddExpenseRequest } from "@/schema/expense/addExpenseSchema";
import { ExpenseResponse } from "@/schema/expense/models/responseModels";

export const AddExpense = async (
  model: AddExpenseRequest,
): Promise<Result<ExpenseResponse>> => {
  const res = await apiClient.post<Result<ExpenseResponse>>(
    api_Urls.addExpense,
    model,
  );

  return res.data;
};

export const UpdateExpense = async (
  transactionId: string,
  model: AddExpenseRequest,
): Promise<Result<ExpenseResponse>> => {
  const res = await apiClient.put<Result<ExpenseResponse>>(
    `${api_Urls.addExpense}/${transactionId}`,
    model,
  );

  return res.data;
};

export const GetExpense = async (
  transactionId: string,
): Promise<Result<ExpenseResponse>> => {
  const res = await apiClient.get<Result<ExpenseResponse>>(
    `${api_Urls.addExpense}/${transactionId}`,
  );

  return res.data;
};
