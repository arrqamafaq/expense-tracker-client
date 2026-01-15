"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { GetTransactionSortFilter } from "@/schema/transaction/models/requestModels";
import { AddLoanResponse } from "@/schema/loan/models/responseModels";
import LoanCard from "../custom/loanCard";
import { getAllLoans } from "@/core/services/transaction/loanService";

const GetLoansPage = () => {
  const [loans, setLoans] = useState<AddLoanResponse[]>([]);

  const searchParams = useSearchParams();

  const params: GetTransactionSortFilter = {
    orderFilter: searchParams.get("orderFilter") || "",
    orderType: searchParams.get("orderType"),
  };

  useEffect(() => {
    const getLoans = async () => {
      const data = await getAllLoans({ params });
      setLoans(data.data);
    };
    getLoans();
  }, []);

  return (
    <div className="flex flex-col gap-3">
      {loans.map((item, index) => (
        <LoanCard key={index} loan={item} />
      ))}
    </div>
  );
};

export default GetLoansPage;
