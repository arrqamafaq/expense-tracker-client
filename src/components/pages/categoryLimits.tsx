"use client";

import { app_Urls } from "@/core/constants/routes/app-urls";
import { CategoryLimitResponse } from "@/schema/category/models/responseModels";
import Link from "next/link";
import CategoryLimitCard from "../custom/categoryLimitCard";
import Card from "../ui/card";

interface Props {
  categories: CategoryLimitResponse[] | null;
  error: string | null;
}

const CategoryLimits = ({ categories, error }: Props) => {
  return (
    <section>
      <h2 className="mb-3 font-semibold">Limits this month</h2>
      <Card>
        {error && <p className="p-4 text-sm text-danger">{error}</p>}
        {!error && !categories && (
          <p className="p-4 text-sm text-muted">Loading</p>
        )}
        {categories?.length === 0 && (
          <p className="p-4 text-sm text-muted">
            No limits set.{" "}
            <Link
              href={app_Urls.category}
              className="text-accent hover:underline"
            >
              Set one on a category
            </Link>
          </p>
        )}
        {categories && categories.length > 0 && (
          <ul className="divide-y divide-line">
            {categories.map((category) => (
              <CategoryLimitCard key={category.id} category={category} />
            ))}
          </ul>
        )}
      </Card>
    </section>
  );
};

export default CategoryLimits;
