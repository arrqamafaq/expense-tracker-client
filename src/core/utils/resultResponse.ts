export interface ProblemDetails {
  title: string;
  detail: string;
  type: string;
  instance: string;
  status: number;
}

interface SuccessResult<T> {
  isSuccess: true;
  statusCode: number;
  message: string;
  data: T;
}

interface FailureResult {
  isSuccess: false;
  statusCode: number;
  message: string;
  data: null;
  problemDetails: ProblemDetails;
}

// check isSuccess first, data is only available on success
export type Result<T> = SuccessResult<T> | FailureResult;
