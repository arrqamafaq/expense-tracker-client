import { api_Urls } from "@/core/constants/routes/api-urls";
import { Result } from "@/core/utils/resultResponse";
import { apiClient } from "@/lib/axios";
import { AddCategoryRequest } from "@/schema/category/models/requestModels";
import { AddCategoryResponse, CategoryLimitResponse } from "@/schema/category/models/responseModels";

export const AddCategory = async (
  model: AddCategoryRequest
): Promise<Result<AddCategoryResponse>> => {
  const data = await apiClient.post<Result<AddCategoryResponse>>(
    api_Urls.addCategory,
    model
  );

  return data.data;
};

export const UpdateCategory = async (
  id: string,
  model: AddCategoryRequest
): Promise<Result<AddCategoryResponse>> => {
  const data = await apiClient.put<Result<AddCategoryResponse>>(
    `${api_Urls.addCategory}/${id}`,
    model
  );

  return data.data;
};

export const DeleteCategory = async (id: string): Promise<Result<string>> => {
  const data = await apiClient.delete<Result<string>>(
    `${api_Urls.addCategory}/${id}`
  );

  return data.data;
};

export const GetAllCategories = async (): Promise<
  Result<AddCategoryResponse[]>
> => {
  const data = await apiClient.get<Result<AddCategoryResponse[]>>(
    api_Urls.addCategory
  );

  return data.data;
};

export const GetCategoriesWithLimits = async (): Promise<
  Result<CategoryLimitResponse[]>
> => {
  const data = await apiClient.get<Result<CategoryLimitResponse[]>>(
    api_Urls.categoryWithLimit
  );

  return data.data;
};
