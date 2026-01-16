import { api_Urls } from "@/core/constants/routes/api-urls";
import { authToken, refToken } from "@/core/constants/routes/storage-names";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { ForgotPasswordRequest } from "@/schema/auth/forgotPassword";
import {
  RefreshTokenResponse,
  SignInResponse,
  SignUpResponse,
} from "@/schema/auth/models/responseModels";
import { ResetPasswordRequest } from "@/schema/auth/resetPasswordSchema";
import { SignInRequest } from "@/schema/auth/signinSchema";
import { SignUpRequest } from "@/schema/auth/signupSchema";

export const signIn = async (
  model: SignInRequest
): Promise<Result<SignInResponse>> => {
  console.log(model);

  //handle with cookies
  const data = (
    await apiClient.post<Result<SignInResponse>>(api_Urls.signin, model)
  ).data;

  localStorage.setItem(authToken, data?.data?.accessToken);
  localStorage.setItem(refToken, data?.data?.refreshToken);

  return data;
};

export const signUp = async (
  model: SignUpRequest
): Promise<Result<SignUpResponse>> => {
  console.log(model);
  const data = (
    await apiClient.post<Result<SignUpResponse>>(api_Urls.signup, model)
  ).data;

  return data;
};

export const refreshAccessToken = async () => {
  const refreshToken = localStorage.getItem(refToken);
  console.log("refresh token", refreshToken);

  if (!refreshToken) return null;

  const res = (await apiClient.post(api_Urls.refresh, refreshToken))
    .data as Result<RefreshTokenResponse>;

  const tokens: RefreshTokenResponse = res.data;

  if (res.isSuccess) {
    console.log("Res access token:" + tokens.accessToken);

    console.log("Res ref token:" + tokens.refreshToken);
    localStorage.setItem(authToken, tokens.accessToken);
    localStorage.setItem(refToken, tokens.refreshToken);
    return tokens.accessToken;
  }

  console.log("Response:", res);
  return null;
};

export const forgotPassword = async (model: ForgotPasswordRequest) => {
  const data = (
    await apiClient.post<Result<string>>(api_Urls.forgotPassword, model)
  ).data;

  return data;
};

export const resetPassword = async (model: ResetPasswordRequest) => {
  const data = (
    await apiClient.post<Result<string>>(api_Urls.resetPassword, model)
  ).data;

  return data;
};
