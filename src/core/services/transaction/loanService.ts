import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { AddLoanRequest } from "@/schema/loan/addLoanSchema";
import { LoanResponse } from "@/schema/loan/models/responseModels";

// loan can have a file, so it is sent as form data
function toFormData(model: AddLoanRequest) {
  const formData = new FormData();
  formData.append("amount", model.amount.toString());
  formData.append("bankAccountId", model.bankAccountId);
  formData.append("fullName", model.fullName);
  formData.append("loanType", model.loanType.toString());
  formData.append("loanDate", new Date(model.loanDate).toISOString());
  if (model.dueDate)
    formData.append("dueDate", new Date(model.dueDate).toISOString());
  if (model.notes) formData.append("notes", model.notes);
  if (model.attachmentFile)
    formData.append("attachmentFile", model.attachmentFile);

  return formData;
}

export const AddLoan = async (
  model: AddLoanRequest,
): Promise<Result<LoanResponse>> => {
  const res = await apiClient.post<Result<LoanResponse>>(
    api_Urls.addLoan,
    toFormData(model),
  );

  return res.data;
};

export const UpdateLoan = async (
  transactionId: string,
  model: AddLoanRequest,
): Promise<Result<LoanResponse>> => {
  const res = await apiClient.put<Result<LoanResponse>>(
    `${api_Urls.addLoan}/${transactionId}`,
    toFormData(model),
  );

  return res.data;
};

export const GetLoan = async (
  transactionId: string,
): Promise<Result<LoanResponse>> => {
  const res = await apiClient.get<Result<LoanResponse>>(
    `${api_Urls.addLoan}/${transactionId}`,
  );

  return res.data;
};

// null if the file can't be downloaded
export const GetLoanAttachment = async (
  transactionId: string,
): Promise<Blob | null> => {
  const res = await apiClient.get<unknown>(
    `${api_Urls.addLoan}/${transactionId}/attachment`,
    { responseType: "blob" },
  );

  return res.data instanceof Blob ? res.data : null;
};
