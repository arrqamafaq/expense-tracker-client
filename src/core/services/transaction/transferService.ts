import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { AddTransferRequest } from "@/schema/transfer/models/requestModels";
import { AddTransferResponse } from "@/schema/transfer/models/responseModels";
import { ParamsProp } from "./transactionService";

export const AddTransfer = async (
  model: AddTransferRequest
): Promise<Result<AddTransferResponse>> => {
  const data = await apiClient.post<Result<AddTransferResponse>>(
    api_Urls.addTransfer,
    model
  );

  return data.data;
};

export const GetAllTransfers = async ({
  params,
}: ParamsProp): Promise<Result<AddTransferResponse[]>> => {
  const route =
    api_Urls.addTransfer +
    `/?orderType=${params.orderType}&?orderFilter=${params.orderFilter}`;
  console.log(route);
  const data = await apiClient.get<Result<AddTransferResponse[]>>(route);

  return data.data;
};
