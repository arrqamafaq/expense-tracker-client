export interface TransferResponse {
  id: string;
  transactionId: string;
  transactionDate: string;
  amount: number;
  description: string;
  notes: string | null;
  fromId: string;
  fromBankName: string;
  toId: string;
  toBankName: string;
}
