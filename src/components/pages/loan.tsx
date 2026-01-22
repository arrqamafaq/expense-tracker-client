"use client";

import { useEffect, useState } from "react";
import { AddLoanResponse } from "@/schema/loan/models/responseModels";
import LoanCard from "../custom/loanCard";
import { getAllLoans } from "@/core/services/transaction/loanService";

const GetLoansPage = () => {
  const [loans, setLoans] = useState<AddLoanResponse[]>([]);

  useEffect(() => {
    const getLoans = async () => {
      const data = await getAllLoans({ params: {} });
      if (data.isSuccess) setLoans(data.data);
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
