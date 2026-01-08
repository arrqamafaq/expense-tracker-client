import Button from "@/components/ui/button";
import React from "react";

const TransactionPage = () => {
  return (
    <div className="flex flex-col h-full">
      <header className="w-full flex justify-between items-center mb-4">
        <p className="text-xl font-bold">Transactions</p>
        <Button variant="secondary" size="small">
          Add Transaction
        </Button>
      </header>

      <section id="sliding-cards" className="flex-1 flex gap-2 w-full h-full">
        <div className="bg-red-500 w-[60%]">Left</div>
        <div className="bg-amber-400 grow">Right</div>
      </section>
    </div>
  );
};

export default TransactionPage;
