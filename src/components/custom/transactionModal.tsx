import React, { useState } from "react";
import Modal from "../ui/modal";
import TranactionPanel, { Tabs } from "./tranactionPanel";
import ExpenseForm from "@/app/(user)/transaction/forms/expenseForm";
import IncomeForm from "@/app/(user)/transaction/forms/incomeForm";
import TransferForm from "@/app/(user)/transaction/forms/transferForm";
import LoanForm from "@/app/(user)/transaction/forms/loanForm";

const TransactionModal = ({ onClose }: { onClose: () => void }) => {
  const [currentTab, setCurrentTab] = useState<Tabs>("Expense");

  return (
    <div className="max-w-xl">
      <Modal title="Add Transaction" onClose={onClose}>
        <TranactionPanel
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
        />
        {currentTab === "Expense" ? (
          <ExpenseForm />
        ) : currentTab === "Income" ? (
          <IncomeForm />
        ) : currentTab === "Loan" ? (
          <LoanForm />
        ) : (
          <TransferForm />
        )}
      </Modal>
    </div>
  );
};

export default TransactionModal;
