import { CategoryLimitResponse } from "@/schema/category/models/responseModels";
import React, { useEffect, useState } from "react";
import CategoryLimitCard from "../custom/categoryLimitCard";
import { GetCategoriesWithLimits } from "@/core/services/category/categoryService";

const CategoryLimits = () => {
  const [categories, setCategories] = useState<CategoryLimitResponse[]>([]);

  useEffect(() => {
    const getCategories = async () => {
      const data = await GetCategoriesWithLimits();
      if (data) {
        setCategories(data.data);
        console.log(data.data);
      }
    };
    getCategories();
  }, []);

  return (
    <div className="flex flex-col gap-2">
      {categories.map((category, index) => (
        <CategoryLimitCard key={index} category={category} />
      ))}
    </div>
  );
};

export default CategoryLimits;
