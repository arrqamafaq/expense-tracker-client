export interface IncomeResponse {
  id: string;
  transactionId: string;
  transactionDate: string;
  amount: number;
  incomeSource: string;
  notes: string | null;
  bankAccountId: string;
  bankName: string;
}
