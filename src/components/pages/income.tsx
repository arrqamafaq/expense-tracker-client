"use client";

import { useEffect, useState } from "react";
import { GetAllIncomes } from "@/core/services/transaction/incomeService";
import { AddIncomeResponse } from "@/schema/income/models/responseModels";
import IncomeCard from "../custom/incomeCard";

const GetIncomesPage = () => {
  const [incomes, setIncomes] = useState<AddIncomeResponse[]>([]);
  useEffect(() => {
    const getIncomes = async () => {
      const data = await GetAllIncomes({ params: {} });
      if (data.isSuccess) setIncomes(data.data);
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
