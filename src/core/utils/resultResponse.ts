export interface Result<T> {
  statusCode: number;
  message: string;
  isSuccess: boolean;
  problemDetails: ProblemDetails;
  data: T;
}

export interface ProblemDetails {
  details: string;
  instance: string;
  type: string;
  title: string;
  statusCode: number;
}
