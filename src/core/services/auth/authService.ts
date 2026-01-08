import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import {
  SignInResponse,
  SignUpResponse,
} from "@/schema/auth/models/responseModels";
import { SignInRequest } from "@/schema/auth/signinSchema";
import { SignUpRequest } from "@/schema/auth/signupSchema";

export const signIn = async (
  model: SignInRequest
): Promise<Result<SignInResponse>> => {
  console.log(model);
  const data = (
    await apiClient.post<Result<SignInResponse>>(api_Urls.signin, model)
  ).data;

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
