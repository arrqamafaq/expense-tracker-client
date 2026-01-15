"use client";

import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";
import { useEffect, useState } from "react";
import TransactionCard from "../custom/transactionCard";
import { useSearchParams } from "next/navigation";
import { GetTransactionSortFilter } from "@/schema/transaction/models/requestModels";
import { GetAllIncomes } from "@/core/services/transaction/incomeService";
import { AddIncomeResponse } from "@/schema/income/models/responseModels";
import IncomeCard from "../custom/incomeCard";

const GetIncomesPage = () => {
  const [incomes, setIncomes] = useState<AddIncomeResponse[]>([]);
  const searchParams = useSearchParams();

  const params: GetTransactionSortFilter = {
    orderType: searchParams.get("orderType"),
    orderFilter: searchParams.get("orderFilter")?.toString() || "",
  };

  useEffect(() => {
    const getIncomes = async () => {
      const data = await GetAllIncomes({ params });
      setIncomes(data.data);
    };
    getIncomes();
  }, []);

  return (
    <div className="flex flex-col gap-3">
      {incomes.map((item, index) => (
        <IncomeCard key={index} income={item} />
      ))}
    </div>
  );
};

export default GetIncomesPage;
