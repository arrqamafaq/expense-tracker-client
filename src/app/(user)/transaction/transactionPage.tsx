"use client";

import TransactionModal from "@/components/custom/transactionModal";
import Button from "@/components/ui/button";
import React, { useState } from "react";

const TransactionPage = () => {
  const [transaction, setTransaction] = useState<boolean>(false);

  function handleTransaction() {
    setTransaction(!transaction);
    console.log(transaction);
  }

  return (
    <div className="flex flex-col h-full">
      <header className="w-full flex justify-between items-center mb-4">
        <p className="text-xl font-bold">Transactions</p>
        <Button variant="secondary" size="small" onClick={handleTransaction}>
          Add Transaction
        </Button>
      </header>

      <section id="sliding-cards" className="flex-1 flex gap-2 w-full h-full">
        <div className="bg-red-500 w-[60%]">Left</div>
        <div className="bg-amber-400 grow">Right</div>
      </section>

      {/* Modal*/}
      {transaction ? <TransactionModal /> : ""}
    </div>
  );
};

export default TransactionPage;
