"use client";

import TransactionModal from "@/components/custom/transactionModal";
import CategoryLimits from "@/components/pages/categoryLimits";
import GetExpensesPage from "@/components/pages/expense";
import GetIncomesPage from "@/components/pages/income";
import GetLoansPage from "@/components/pages/loan";
import GetTransactionsPage from "@/components/pages/transactions";
import GetTransfersPage from "@/components/pages/transfer";
import Button from "@/components/ui/button";
import { TransactionType } from "@/enums/enums";
import { getEnumOptions } from "@/lib/enumToArray";
import { GetCategoriesWithLimits } from "@/core/services/category/categoryService";
import useFetch from "@/hooks/use-fetch";
import { useState } from "react";

const TransactionPage = () => {
  const limits = useFetch(GetCategoriesWithLimits);
  const [transaction, setTransaction] = useState<boolean>(false);
  const [filter, setFilter] = useState<TransactionType>(TransactionType.All);

  function handleTransaction() {
    setTransaction(!transaction);
  }

  return (
    <div className="flex flex-col h-full">
      <header className="w-full flex justify-between items-center mb-4">
        <p className="text-xl font-bold">Transactions</p>
        <Button variant="secondary" size="small" onClick={handleTransaction}>
          Add Transaction
        </Button>
      </header>

      <section id="sliding-cards" className="flex-1 flex gap-8 w-full h-full">
        <div className="w-[60%] flex flex-col gap-4">
          {/* <GroupedTransactions transaction={transaction} /> */}
          <div className="flex gap-2 flex-wrap">
            {getEnumOptions(TransactionType)
              .map((item) => (
                <Button
                  key={item.value}
                  className={`hover:bg-slate-100 ${
                    filter == item.value
                      ? "bg-slate-100 text-zinc-800"
                      : "bg-zinc-800 "
                  } `}
                  onClick={() => setFilter(item.value)}
                >
                  {item.label}
                </Button>
              ))
              .reverse()}
          </div>
          <div>
            {filter == TransactionType.Expense ? (
              <GetExpensesPage />
            ) : filter == TransactionType.Income ? (
              <GetIncomesPage />
            ) : filter == TransactionType.Loan ? (
              <GetLoansPage />
            ) : filter == TransactionType.Transfer ? (
              <GetTransfersPage />
            ) : filter == TransactionType.All ? (
              <GetTransactionsPage />
            ) : (
              <GetTransactionsPage />
            )}
          </div>
        </div>
        <div className="grow">
          <CategoryLimits categories={limits.data} error={limits.error} />
        </div>
      </section>

      {/* Modal*/}
      {transaction && <TransactionModal onClose={handleTransaction} />}
    </div>
  );
};

export default TransactionPage;
