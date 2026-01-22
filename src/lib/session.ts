import { authToken, refToken } from "@/core/constants/routes/storage-names";

export const getAccessToken = () => localStorage.getItem(authToken);

export const getRefreshToken = () => localStorage.getItem(refToken);

export function saveSession(tokens: {
  accessToken: string;
  refreshToken: string;
}) {
  localStorage.setItem(authToken, tokens.accessToken);
  localStorage.setItem(refToken, tokens.refreshToken);
}

export function clearSession() {
  localStorage.removeItem(authToken);
  localStorage.removeItem(refToken);
}
