import React, { useState } from "react";
import Modal from "../ui/modal";
import TranactionPanel, { Tabs } from "./tranactionPanel";
import ExpenseForm from "@/app/(user)/transaction/expenseForm";
import IncomeForm from "@/app/(user)/transaction/incomeForm";
import TransferForm from "@/app/(user)/transaction/transferForm";

const TransactionModal = () => {
  const [currentTab, setCurrentTab] = useState<Tabs>("Expense");

  return (
    <div className="max-w-xl">
      <Modal title="Add Transaction" button>
        <TranactionPanel setCurrentTab={setCurrentTab} />
        {currentTab === "Expense" ? (
          <ExpenseForm />
        ) : currentTab === "Income" ? (
          <IncomeForm />
        ) : (
          <TransferForm />
        )}
      </Modal>
    </div>
  );
};

export default TransactionModal;
