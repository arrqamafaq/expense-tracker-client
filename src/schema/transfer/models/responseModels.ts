import { AddTransferRequest } from "./requestModels";

export interface AddTransferResponse extends AddTransferRequest {
  id: string;
  transactionId: string;
}
