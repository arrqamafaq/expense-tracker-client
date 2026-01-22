import { api_Urls } from "@/core/constants/routes/api-urls";
import { app_Urls, base_Url } from "@/core/constants/routes/app-urls";
import { mapAxiosErrorToResult } from "@/core/utils/errorResult";
import { Result } from "@/core/utils/resultResponse";
import { RefreshTokenResponse } from "@/schema/auth/models/responseModels";
import axios, { InternalAxiosRequestConfig, isAxiosError } from "axios";
import {
  clearSession,
  getAccessToken,
  getRefreshToken,
  saveSession,
} from "./session";

export const apiClient = axios.create({
  baseURL: base_Url,
});

// send the token with every request
apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// requests failing together share one refresh call, because a refresh token works only once
let refreshing: Promise<string | null> | null = null;

function refreshAccessToken() {
  refreshing ??= requestNewToken().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

// returns null if the session is over, throws if the server can't be reached
async function requestNewToken(): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  // plain axios, so the interceptors below don't run for this request
  const { data } = await axios.post<Result<RefreshTokenResponse>>(
    api_Urls.refresh,
    { refreshToken },
    { baseURL: base_Url },
  );

  if (!data.isSuccess) return null;

  saveSession(data.data);
  return data.data.accessToken;
}

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

// never rejects, every failure is returned as a Result
apiClient.interceptors.response.use(
  (response) => response,

  async (error: unknown) => {
    const request = isAxiosError(error)
      ? (error.config as RetryConfig | undefined)
      : undefined;

    if (
      isAxiosError(error) &&
      error.response?.status === 401 &&
      request &&
      !request._retry
    ) {
      request._retry = true;

      try {
        if (await refreshAccessToken()) return apiClient(request);

        clearSession();
        window.location.replace(app_Urls.login);
      } catch (refreshError) {
        return { data: mapAxiosErrorToResult(refreshError) };
      }
    }

    return { data: mapAxiosErrorToResult(error) };
  },
);
