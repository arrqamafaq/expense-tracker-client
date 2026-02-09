"use client";

import TransactionModal from "@/components/custom/transactionModal";
import TransactionRow from "@/components/custom/transactionRow";
import CategoryLimits from "@/components/pages/categoryLimits";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import ConfirmDialog from "@/components/ui/confirmDialog";
import { EmptyState, ErrorState, Loading } from "@/components/ui/feedback";
import PageHeader from "@/components/ui/pageHeader";
import RowActions from "@/components/ui/rowActions";
import Segmented from "@/components/ui/segmented";
import { GetCategoriesWithLimits } from "@/core/services/category/categoryService";
import {
  DeleteTransaction,
  GetAllTransactions,
} from "@/core/services/transaction/transactionService";
import { TransactionType } from "@/enums/enums";
import useFetch from "@/hooks/use-fetch";
import { formatDate } from "@/lib/format";
import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";
import { useState } from "react";

const filters = [
  { label: "All", value: null },
  { label: "Expense", value: TransactionType.Expense },
  { label: "Income", value: TransactionType.Income },
  { label: "Transfer", value: TransactionType.Transfer },
  { label: "Loan", value: TransactionType.Loan },
];

type Dialog =
  | { type: "add" }
  | { type: "edit" | "delete"; transaction: TransactionBasicResponse };

// keeps the order, so latest date comes first
function groupByDate(transactions: TransactionBasicResponse[]) {
  const groups = new Map<string, TransactionBasicResponse[]>();

  for (const transaction of transactions) {
    const date = formatDate(transaction.transactionDate);
    const group = groups.get(date);

    if (group) group.push(transaction);
    else groups.set(date, [transaction]);
  }

  return [...groups];
}

const TransactionPage = () => {
  const { data, error, isLoading, reload } = useFetch(GetAllTransactions);
  const limits = useFetch(GetCategoriesWithLimits);
  const [filter, setFilter] = useState<TransactionType | null>(null);
  const [dialog, setDialog] = useState<Dialog | null>(null);

  const transactions = data?.filter(
    (item) => filter === null || item.transactionType === filter,
  );

  const close = () => setDialog(null);

  function closeAndReload() {
    close();
    reload();
    limits.reload();
  }

  return (
    <>
      <PageHeader title="Transactions">
        <Button
          type="button"
          size="small"
          onClick={() => setDialog({ type: "add" })}
        >
          Add transaction
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <section>
          <Segmented
            label="Filter by type"
            options={filters}
            value={filter}
            onChange={setFilter}
            className="mb-6 sm:w-fit"
          />

          {isLoading && <Loading />}
          {error && <ErrorState message={error} onRetry={reload} />}
          {transactions?.length === 0 && (
            <EmptyState
              title="No transactions here"
              description="Add an expense, income, transfer or loan and it will show up in this list."
            />
          )}

          {transactions && (
            <div className="flex flex-col gap-6">
              {groupByDate(transactions).map(([date, items]) => (
                <div key={date}>
                  <h2 className="mb-2 text-sm font-medium text-muted">
                    {date}
                  </h2>
                  <Card>
                    <ul className="divide-y divide-line">
                      {items.map((transaction) => (
                        <TransactionRow
                          key={transaction.id}
                          transaction={transaction}
                        >
                          <RowActions
                            name={transaction.description}
                            onEdit={() =>
                              setDialog({ type: "edit", transaction })
                            }
                            onDelete={() =>
                              setDialog({ type: "delete", transaction })
                            }
                          />
                        </TransactionRow>
                      ))}
                    </ul>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </section>

        <CategoryLimits categories={limits.data} error={limits.error} />
      </div>

      {(dialog?.type === "add" || dialog?.type === "edit") && (
        <TransactionModal
          transaction={dialog.type === "edit" ? dialog.transaction : undefined}
          onClose={close}
          onSaved={closeAndReload}
        />
      )}
      {dialog?.type === "delete" && (
        <ConfirmDialog
          title={`Delete ${dialog.transaction.description}?`}
          description="The wallet balance will go back to what it was without this transaction."
          onConfirm={() => DeleteTransaction(dialog.transaction)}
          onClose={close}
          onDeleted={closeAndReload}
        />
      )}
    </>
  );
};

export default TransactionPage;
