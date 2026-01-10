import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { AddExpenseRequest } from "@/schema/expense/models/requestModels";
import { AddExpenseResponse } from "@/schema/expense/models/responseModels";

export const AddExpense = async (
  model: AddExpenseRequest
): Promise<Result<AddExpenseResponse>> => {
  const data = await apiClient.post<Result<AddExpenseResponse>>(
    api_Urls.addExpense,
    model
  );

  return data.data;
};
