import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { AddLoanRequest } from "@/schema/loan/models/requestModels";
import { AddLoanResponse } from "@/schema/loan/models/responseModels";

export const AddLoan = async (
  model: AddLoanRequest
): Promise<Result<AddLoanResponse>> => {
  const data = await apiClient.post<Result<AddLoanResponse>>(
    api_Urls.addLoan,
    model
  );

  return data.data;
};
