import { base_Url } from "@/core/constants/routes/app-urls";
import { authToken, refToken } from "@/core/constants/routes/storage-names";
import { refreshAccessToken } from "@/core/services/auth/authService";
import { mapAxiosErrorToResult } from "@/core/utils/errorResult";
import axios from "axios";

export const apiClient = axios.create({
  baseURL: base_Url,
});

//interceptor (middleware of axios) => can use this for sending token with the header with everyRequest if present in local Storage and can also be used to handle Global exception handling
apiClient.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem(authToken);
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

//refresh token
apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const newToken = await refreshAccessToken();

      console.log("new token:" + newToken);

      if (newToken) {
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return apiClient(originalRequest); // 🔁 retry
      }

      // Refresh failed → force logout
      localStorage.removeItem(authToken);
      localStorage.removeItem(refToken);
      // window.location.href = "/login";
    } else if (status === 403) {
      // toast.error("You do not have permission to access this resource.");
      // window.location.href = "/login";
      console.log("You do not have permission to access this resource.");
    } else if (status === 404) {
      // toast.error("Resource not found.");
      console.log("Resource not found.");
    } else if (status >= 500) {
      // toast.error("Server error. Please try again later.");
      console.log("Server error. Please try again later");
    }

    return Promise.resolve({
      data: mapAxiosErrorToResult(error),
    });
  }
);

//global exception handling:
// apiClient.interceptors.response.use(
//   (response) => response,

//   (error) => {
//     const status = error.response?.status;

//     if (status === 401) {
//       // toast.error("Session expired. Please login again.");
//       console.log("Session expired. Please login again.");
//       window.location.href = "/login";
//     } else if (status === 403) {
//       // toast.error("You do not have permission to access this resource.");
//       console.log("You do not have permission to access this resource.");
//     } else if (status === 404) {
//       // toast.error("Resource not found.");
//       console.log("Resource not found.");
//     } else if (status >= 500) {
//       // toast.error("Server error. Please try again later.");
//       console.log("Server error. Please try again later");
//     }

//     // IMPORTANT: Return a Result<T>, not a rejected promise
//     return Promise.resolve({
//       data: mapAxiosErrorToResult(error),
//     });
//   }
// );
