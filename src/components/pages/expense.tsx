"use client";

import { useEffect, useState } from "react";
import { AddExpenseResponse } from "@/schema/expense/models/responseModels";
import ExpenseCard from "../custom/expenseCard";
import { GetAllExpenses } from "@/core/services/transaction/expenseService";

const GetExpensesPage = () => {
  const [expenses, setexpenses] = useState<AddExpenseResponse[]>([]);

  useEffect(() => {
    const getexpenses = async () => {
      const data = await GetAllExpenses({ params: {} });
      if (data.isSuccess) setexpenses(data.data);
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
