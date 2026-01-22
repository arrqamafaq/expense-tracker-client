import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { saveSession } from "@/lib/session";
import { ForgotPasswordRequest } from "@/schema/auth/forgotPassword";
import {
  SignInResponse,
  SignUpResponse,
} from "@/schema/auth/models/responseModels";
import { ResetPasswordRequest } from "@/schema/auth/resetPasswordSchema";
import { SignInRequest } from "@/schema/auth/signinSchema";
import { SignUpRequest } from "@/schema/auth/signupSchema";

export const signIn = async (
  model: SignInRequest,
): Promise<Result<SignInResponse>> => {
  const { data } = await apiClient.post<Result<SignInResponse>>(
    api_Urls.signin,
    model,
  );

  if (data.isSuccess) saveSession(data.data);

  return data;
};

export const signUp = async (
  model: SignUpRequest,
): Promise<Result<SignUpResponse>> => {
  const { data } = await apiClient.post<Result<SignUpResponse>>(
    api_Urls.signup,
    { email: model.email, password: model.password },
  );

  return data;
};

export const forgotPassword = async (
  model: ForgotPasswordRequest,
): Promise<Result<string>> => {
  const { data } = await apiClient.post<Result<string>>(
    api_Urls.forgotPassword,
    model,
  );

  return data;
};

export const resetPassword = async (
  model: ResetPasswordRequest,
): Promise<Result<string>> => {
  const { data } = await apiClient.post<Result<string>>(
    api_Urls.resetPassword,
    { email: model.email, otp: model.otp, password: model.password },
  );

  return data;
};
