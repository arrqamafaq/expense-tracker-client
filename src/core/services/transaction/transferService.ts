import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { AddTransferRequest } from "@/schema/transfer/addTransferSchema";
import { TransferResponse } from "@/schema/transfer/models/responseModels";

export const AddTransfer = async (
  model: AddTransferRequest,
): Promise<Result<TransferResponse>> => {
  const res = await apiClient.post<Result<TransferResponse>>(
    api_Urls.addTransfer,
    model,
  );

  return res.data;
};

export const UpdateTransfer = async (
  transactionId: string,
  model: AddTransferRequest,
): Promise<Result<TransferResponse>> => {
  const res = await apiClient.put<Result<TransferResponse>>(
    `${api_Urls.addTransfer}/${transactionId}`,
    model,
  );

  return res.data;
};

export const GetTransfer = async (
  transactionId: string,
): Promise<Result<TransferResponse>> => {
  const res = await apiClient.get<Result<TransferResponse>>(
    `${api_Urls.addTransfer}/${transactionId}`,
  );

  return res.data;
};
