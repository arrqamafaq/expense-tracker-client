import { AddExpenseRequest } from "./requestModels";

export interface AddExpenseResponse extends AddExpenseRequest {
  id: string;
  transactionId: string;
}
