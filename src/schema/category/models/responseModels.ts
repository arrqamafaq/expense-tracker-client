import { AddCategoryRequest } from "./requestModels";

export interface AddCategoryResponse extends AddCategoryRequest {
  id: string;
  categoryType: number;
  userId: string;
}
