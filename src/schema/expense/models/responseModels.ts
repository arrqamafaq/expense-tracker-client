export interface ExpenseResponse {
  id: string;
  transactionId: string;
  transactionDate: string;
  amount: number;
  description: string;
  notes: string | null;
  categoryId: string;
  categoryName: string;
  categoryIcon: string;
  bankAccountId: string;
  bankName: string;
}
