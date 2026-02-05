"use client";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import ConfirmDialog from "@/components/ui/confirmDialog";
import { EmptyState, ErrorState, Loading } from "@/components/ui/feedback";
import Modal from "@/components/ui/modal";
import PageHeader from "@/components/ui/pageHeader";
import RowActions from "@/components/ui/rowActions";
import {
  DeleteCategory,
  GetAllCategories,
} from "@/core/services/category/categoryService";
import useFetch from "@/hooks/use-fetch";
import { formatMoney } from "@/lib/format";
import { AddCategoryResponse } from "@/schema/category/models/responseModels";
import { useState } from "react";
import CategoryForm from "./forms/categoryForm";

type Dialog =
  | { type: "add" }
  | { type: "edit" | "delete"; category: AddCategoryResponse };

const CategoryPage = () => {
  const {
    data: categories,
    error,
    isLoading,
    reload,
  } = useFetch(GetAllCategories);
  const [dialog, setDialog] = useState<Dialog | null>(null);

  const close = () => setDialog(null);

  function closeAndReload() {
    close();
    reload();
  }

  return (
    <>
      <PageHeader title="Categories">
        <Button
          type="button"
          size="small"
          onClick={() => setDialog({ type: "add" })}
        >
          Add category
        </Button>
      </PageHeader>

      {isLoading && <Loading />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {categories?.length === 0 && (
        <EmptyState
          title="No categories yet"
          description="Every expense needs a category. Add one to get started."
        />
      )}

      {categories && categories.length > 0 && (
        <Card>
          <ul className="divide-y divide-line">
            {categories.map((category) => (
              <li
                key={category.id}
                className="flex items-center gap-3 py-2 pr-2 pl-4"
              >
                <span aria-hidden className="w-8 shrink-0 text-center text-xl">
                  {category.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{category.name}</p>
                  <p className="text-sm text-muted tabular-nums">
                    {category.limit
                      ? `${formatMoney(category.limit)} a month`
                      : "No limit"}
                  </p>
                </div>
                <RowActions
                  name={category.name}
                  onEdit={() => setDialog({ type: "edit", category })}
                  onDelete={() => setDialog({ type: "delete", category })}
                />
              </li>
            ))}
          </ul>
        </Card>
      )}

      {dialog?.type === "add" && (
        <Modal title="Add category" onClose={close}>
          <CategoryForm onSaved={closeAndReload} />
        </Modal>
      )}
      {dialog?.type === "edit" && (
        <Modal title="Edit category" onClose={close}>
          <CategoryForm category={dialog.category} onSaved={closeAndReload} />
        </Modal>
      )}
      {dialog?.type === "delete" && (
        <ConfirmDialog
          title={`Delete ${dialog.category.name}?`}
          description="You won't be able to use it for new expenses. Past expenses keep it."
          onConfirm={() => DeleteCategory(dialog.category.id)}
          onClose={close}
          onDeleted={closeAndReload}
        />
      )}
    </>
  );
};

export default CategoryPage;
