"use client";

import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";
import { useEffect, useState } from "react";
import TransactionCard from "../custom/transactionCard";
import { GetAllTransactions } from "@/core/services/transaction/transactionService";
import { AddTransferResponse } from "@/schema/transfer/models/responseModels";
import { GetAllTransfers } from "@/core/services/transaction/transferService";
import { useSearchParams } from "next/navigation";
import { GetTransactionSortFilter } from "@/schema/transaction/models/requestModels";

const GetTransfersPage = () => {
  const [transfers, setTransfers] = useState<AddTransferResponse[]>([]);

  const searchParams = useSearchParams();

  const params: GetTransactionSortFilter = {
    orderType: searchParams.get("orderType"),
    orderFilter: searchParams.get("orderFilter")?.toString() || "",
  };

  useEffect(() => {
    const getTransfers = async () => {
      const data = await GetAllTransfers({ params });
      setTransfers(data.data);
    };
    getTransfers();
  }, []);

  return (
    <div>
      {transfers.map((item, index) => (
        <TransactionCard key={index} transaction={item} />
      ))}
    </div>
  );
};

export default GetTransfersPage;
