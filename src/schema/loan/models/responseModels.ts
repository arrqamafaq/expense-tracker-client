import { LoanType } from "@/enums/enums";

export interface LoanResponse {
  id: string;
  transactionId: string;
  transactionDate: string;
  amount: number;
  fullName: string;
  notes: string | null;
  loanType: LoanType;
  loanDate: string;
  dueDate: string | null;
  fileId: string | null;
  bankAccountId: string;
  bankName: string;
}
