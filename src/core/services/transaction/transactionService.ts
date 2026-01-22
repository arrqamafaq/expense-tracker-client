import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { GetTransactionSortFilter } from "@/schema/transaction/models/requestModels";
import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";

export interface ParamsProp {
  params: GetTransactionSortFilter;
}

export const GetAllTransactions = async ({
  params,
}: ParamsProp): Promise<Result<TransactionBasicResponse[]>> => {
  const data = await apiClient.get<Result<TransactionBasicResponse[]>>(
    api_Urls.getTransactions,
    { params }
  );

  return data.data;
};
