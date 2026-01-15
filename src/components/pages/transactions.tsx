"use client";

import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";
import { useEffect, useState } from "react";
import TransactionCard from "../custom/transactionCard";
import { GetAllTransactions } from "@/core/services/transaction/transactionService";
import { useSearchParams } from "next/navigation";
import { GetTransactionSortFilter } from "@/schema/transaction/models/requestModels";

const GetTransactionsPage = () => {
  const [transactions, setTransactions] = useState<TransactionBasicResponse[]>(
    []
  );

  const searchParams = useSearchParams();

  const params: GetTransactionSortFilter = {
    orderType: searchParams.get("orderType"),
    orderFilter: searchParams.get("orderFilter")?.toString() || "",
  };

  useEffect(() => {
    const getTransactions = async () => {
      const data = await GetAllTransactions({ params });
      setTransactions(data.data);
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
