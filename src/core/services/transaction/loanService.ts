import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { AddLoanResponse } from "@/schema/loan/models/responseModels";
import { ParamsProp } from "./transactionService";

export const AddLoan = async (
  model: FormData
): Promise<Result<AddLoanResponse>> => {
  const data = await apiClient.post<Result<AddLoanResponse>>(
    api_Urls.addLoan,
    model
  );

  return data.data;
};

export const getAllLoans = async ({
  params,
}: ParamsProp): Promise<Result<AddLoanResponse[]>> => {
  const data = await apiClient.get<Result<AddLoanResponse[]>>(
    api_Urls.addLoan,
    { params }
  );

  return data.data;
};
