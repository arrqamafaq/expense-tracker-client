export const base_Url =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5132";

export const app_Urls = {
  dashboard: "/dashboard",
  wallet: "/wallet",
  category: "/category",
  transaction: "/transaction",
  login: "/login",
  signup: "/signup",
  forgotPassword: "/forget-password",
};
