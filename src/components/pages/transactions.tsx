"use client";

import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";
import { useEffect, useState } from "react";
import TransactionCard from "../custom/transactionCard";
import { GetAllTransactions } from "@/core/services/transaction/transactionService";

const GetTransactionsPage = () => {
  const [transactions, setTransactions] = useState<TransactionBasicResponse[]>(
    []
  );

  useEffect(() => {
    const getTransactions = async () => {
      const data = await GetAllTransactions({ params: {} });
      if (data.isSuccess) setTransactions(data.data);
    };
    getTransactions();
  }, []);

  return (
    <div className="flex flex-col gap-3">
      {transactions.map((item, index) => (
        <TransactionCard key={index} transaction={item} />
      ))}
    </div>
  );
};

export default GetTransactionsPage;
