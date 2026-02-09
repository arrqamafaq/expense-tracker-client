import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { AddIncomeRequest } from "@/schema/income/addIncomeSchema";
import { IncomeResponse } from "@/schema/income/models/responseModels";

export const AddIncome = async (
  model: AddIncomeRequest,
): Promise<Result<IncomeResponse>> => {
  const res = await apiClient.post<Result<IncomeResponse>>(
    api_Urls.addIncome,
    model,
  );

  return res.data;
};

export const UpdateIncome = async (
  transactionId: string,
  model: AddIncomeRequest,
): Promise<Result<IncomeResponse>> => {
  const res = await apiClient.put<Result<IncomeResponse>>(
    `${api_Urls.addIncome}/${transactionId}`,
    model,
  );

  return res.data;
};

export const GetIncome = async (
  transactionId: string,
): Promise<Result<IncomeResponse>> => {
  const res = await apiClient.get<Result<IncomeResponse>>(
    `${api_Urls.addIncome}/${transactionId}`,
  );

  return res.data;
};
