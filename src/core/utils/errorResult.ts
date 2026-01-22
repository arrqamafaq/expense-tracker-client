import { isAxiosError } from "axios";
import { ProblemDetails, Result } from "./resultResponse";

export function mapAxiosErrorToResult(error: unknown): Result<never> {
  const response = isAxiosError<Partial<ProblemDetails>>(error)
    ? error.response
    : undefined;
  const status = response?.status ?? 500;

  return {
    isSuccess: false,
    statusCode: status,
    message: "",
    data: null,
    problemDetails: {
      title:
        response?.data?.title ??
        (response
          ? "Something went wrong, please try again"
          : "Can't reach the server, please try again"),
      detail: response?.data?.detail ?? "",
      type: response?.data?.type ?? "",
      instance: response?.data?.instance ?? "",
      status,
    },
  };
}
