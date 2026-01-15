"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AddExpenseResponse } from "@/schema/expense/models/responseModels";
import { GetTransactionSortFilter } from "@/schema/transaction/models/requestModels";
import ExpenseCard from "../custom/expenseCard";
import { GetAllExpenses } from "@/core/services/transaction/expenseService";

const GetExpensesPage = () => {
  const [expenses, setexpenses] = useState<AddExpenseResponse[]>([]);

  const searchParams = useSearchParams();

  const params: GetTransactionSortFilter = {
    orderType: searchParams.get("orderType"),
    orderFilter: searchParams.get("orderFilter")?.toString() || "",
  };

  useEffect(() => {
    const getexpenses = async () => {
      const data = await GetAllExpenses({ params });
      setexpenses(data.data);
    };
    getexpenses();
  }, []);

  return (
    <div className="flex flex-col gap-3">
      {expenses.map((item, index) => (
        <ExpenseCard key={index} expense={item} />
      ))}
    </div>
  );
};

export default GetExpensesPage;
