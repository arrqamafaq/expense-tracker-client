import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { AddIncomeRequest } from "@/schema/income/models/requestModels";
import { AddIncomeResponse } from "@/schema/income/models/responseModels";
import { ParamsProp } from "./transactionService";

export const AddIncome = async (
  model: AddIncomeRequest
): Promise<Result<AddIncomeResponse>> => {
  const data = await apiClient.post<Result<AddIncomeResponse>>(
    api_Urls.addIncome,
    model
  );

  return data.data;
};

export const GetAllIncomes = async ({
  params,
}: ParamsProp): Promise<Result<AddIncomeResponse[]>> => {
  const route =
    api_Urls.addIncome +
    `/?orderType=${params.orderType}&?orderFilter=${params.orderFilter}`;
  console.log(route);
  const data = await apiClient.get<Result<AddIncomeResponse[]>>(route);

  return data.data;
};
