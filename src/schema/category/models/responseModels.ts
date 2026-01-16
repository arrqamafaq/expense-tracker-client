import { AddCategoryRequest } from "./requestModels";

export interface AddCategoryResponse extends AddCategoryRequest {
  id: string;
  categoryType: number;
  userId: string;
}

export interface CategoryLimitResponse {
  id: string;
  name: string;
  icon: string;
  limit: number;
  quotaSpent: number;
}
