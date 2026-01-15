import { LoanType, TransactionType } from "@/enums/enums";

export interface TransactionBasicResponse {
  amount: number;
  transactionType: TransactionType;
  createdOn: Date;
  category: string;
  loanType: LoanType;
}
