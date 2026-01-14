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
  const route =
    api_Urls.getTransactions +
    `/?orderType=${params.orderType}&?orderFilter=${params.orderFilter}`;
  console.log(route);
  const data = await apiClient.get<Result<TransactionBasicResponse[]>>(route);

  return data.data;
};
