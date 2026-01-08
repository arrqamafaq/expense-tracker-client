import { base_Url } from "@/core/constants/routes/app-urls";
import axios from "axios";

export const apiClient = axios.create({
  baseURL: base_Url,
});

//interceptor (middleware of axios) => can use this for sending token with the header with everyRequest if present in local Storage and can also be used to handle Global exception handling
