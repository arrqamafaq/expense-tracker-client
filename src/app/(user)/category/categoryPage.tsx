"use client";

import CategoryModal from "@/components/custom/categoryModal";
import Button from "@/components/ui/button";
import { useState } from "react";

const CategoryPage = () => {
  const [category, setCategory] = useState<boolean>();

  function openCategory() {
    setCategory(!category);
    console.log(category);
  }

  return (
    <div>
      <header className="w-full flex justify-between items-center mb-4">
        <p className="text-xl font-bold">Category</p>
        <Button variant="secondary" size="small" onClick={openCategory}>
          Add Category
        </Button>
      </header>

      <section id="sliding-cards" className="flex gap-6 flex-wrap">
        {category ? <CategoryModal /> : ""}
      </section>
    </div>
  );
};

export default CategoryPage;
