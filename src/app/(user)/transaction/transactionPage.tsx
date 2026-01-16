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
import { getEnumKeyValue } from "@/lib/enumToArray";
import { useState } from "react";

const TransactionPage = () => {
  const [transaction, setTransaction] = useState<boolean>(false);
  const [filter, setFilter] = useState<TransactionType>(TransactionType.All);

  console.log(filter);

  function handleTransaction() {
    setTransaction(!transaction);
    console.log(transaction);
  }

  // const transactions: TransactionBasicResponse[] = [
  //   {
  //     amount: 2500,
  //     type: TransactionType.Loan,
  //     date: new Date("2025-01-01"),
  //     category: "Salary",
  //   },
  //   {
  //     amount: 150,
  //     type: TransactionType.Expense,
  //     date: new Date("2025-01-02"),
  //     category: "Groceries",
  //   },
  //   {
  //     amount: 75,
  //     type: TransactionType.Expense,
  //     date: new Date("2025-01-03"),
  //     category: "Transport",
  //   },
  //   {
  //     amount: 200,
  //     type: TransactionType.Expense,
  //     date: new Date("2025-01-04"),
  //     category: "Utilities",
  //   },
  //   {
  //     amount: 500,
  //     type: TransactionType.Loan,
  //     date: new Date("2025-01-05"),
  //     category: "Freelance",
  //   },
  //   {
  //     amount: 60,
  //     type: TransactionType.Income,
  //     date: new Date("2025-01-07"),
  //     category: "Entertainment",
  //   },
  //   {
  //     amount: 120,
  //     type: TransactionType.Transfer,
  //     date: new Date("2025-01-07"),
  //     category: "Dining",
  //   },
  //   {
  //     amount: 300,
  //     type: TransactionType.Loan,
  //     date: new Date("2025-01-08"),
  //     category: "Bonus",
  //   },
  //   {
  //     amount: 90,
  //     type: TransactionType.Expense,
  //     date: new Date("2025-01-09"),
  //     category: "Shopping",
  //   },
  //   {
  //     amount: 45,
  //     type: TransactionType.Transfer,
  //     date: new Date("2025-01-09"),
  //     category: "Subscriptions",
  //   },
  // ];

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
            {getEnumKeyValue(TransactionType)
              .map((item, index) => (
                <Button
                  key={index}
                  id={item.key}
                  className={`hover:bg-slate-100 ${
                    filter == item.key
                      ? "bg-slate-100 text-zinc-800"
                      : "bg-zinc-800 "
                  } `}
                  onClick={() => setFilter(item.key)}
                >
                  {item.value as string}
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
          <div className="mb-4 text-base font-semibold py-2">
            Category Limits
          </div>
          <CategoryLimits />
        </div>
      </section>

      {/* Modal*/}
      {transaction && <TransactionModal />}
    </div>
  );
};

export default TransactionPage;
