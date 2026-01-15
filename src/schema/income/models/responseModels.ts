import { AddIncomeRequest } from "./requestModels";

export interface AddIncomeResponse extends AddIncomeRequest {
  id: string;
  transactionId: string;
  bankName: string;
}
