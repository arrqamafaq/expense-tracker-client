import { LoanType } from "@/enums/enums";
import { AddLoanRequest } from "./requestModels";

export interface AddLoanResponse extends AddLoanRequest {
  id: string;
  transactionId: string;
  loanType: LoanType;
}
