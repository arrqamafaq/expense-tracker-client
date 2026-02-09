import { LoanType, TransactionType } from "@/enums/enums";

export interface TransactionBasicResponse {
  id: string;
  amount: number;
  transactionType: TransactionType;
  transactionDate: string;
  loanType: LoanType | null;
  description: string;
  notes: string | null;
  categoryName: string | null;
  categoryIcon: string | null;
  bankName: string | null;
}
