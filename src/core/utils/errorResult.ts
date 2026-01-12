import { Result } from "./resultResponse";

export function mapAxiosErrorToResult<T>(error): Result<T> {
  return {
    isSuccess: false,
    statusCode: error.response?.status ?? 500,
    message: "",
    data: null,
    problemDetails: {
      title: error.response?.data?.title ?? "Something went wrong",
      detail: error.response?.data?.detail ?? "",
      type: error.response?.data?.type ?? "",
      instance: error.response?.data?.instance ?? "",
      status: error.response?.status ?? 500,
    },
  };
}
