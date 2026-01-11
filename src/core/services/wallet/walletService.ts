import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { AddWalletRequest } from "@/schema/wallet/addWalletSchema";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";

export const AddWallet = async (
  model: AddWalletRequest
): Promise<Result<AddWalletResponse>> => {
  const data = await apiClient.post<Result<AddWalletResponse>>(
    api_Urls.addWallet,
    model
  );

  return data.data;
};

export const GetWallets = async (): Promise<Result<AddWalletResponse[]>> => {
  const res = await apiClient.get<Result<AddWalletResponse[]>>(
    api_Urls.addWallet
  );

  return res.data;
};
