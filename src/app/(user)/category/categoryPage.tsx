"use client";

import CategoryModal from "@/components/custom/categoryModal";
import Button from "@/components/ui/button";
import { GetAllCategories } from "@/core/services/category/categoryService";
import { AddCategoryResponse } from "@/schema/category/models/responseModels";
import { useEffect, useState } from "react";

const CategoryPage = () => {
  const [category, setCategory] = useState<boolean>();
  const [categories, setCategories] = useState<AddCategoryResponse[]>([]);

  useEffect(() => {
    const FetchData = async () => {
      const data = await GetAllCategories();
      if (data.isSuccess) {
        setCategories(data.data);
      }
    };
    FetchData();
  }, []);

  function openCategory() {
    setCategory(!category);
    console.log(category);
  }

  return (
    <div className="h-full">
      <header className="w-full flex justify-between items-center mb-4">
        <p className="text-xl font-bold">Category</p>
        <Button variant="secondary" size="small" onClick={openCategory}>
          Add Category
        </Button>
      </header>

      <section id="sliding-cards" className="flex gap-4 flex-wrap py-4">
        {categories.map((cat, index) => (
          <div
            key={index}
            id={cat.id}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full  text-xl">
              {cat.icon}
            </div>
            <div className="flex-1 font-light text-base text-slate-300">
              {cat.name}
            </div>
            <div className="text-sm font-light text-slate-300">
              Limit: <span className="text-slate-300 text-xs">{cat.limit}</span>
              {cat.categoryType === 2 ? (
                <Button variant="warning">Delete</Button>
              ) : (
                ""
              )}
            </div>
          </div>
        ))}

        {category ? <CategoryModal /> : ""}
      </section>
    </div>
  );
};

export default CategoryPage;
