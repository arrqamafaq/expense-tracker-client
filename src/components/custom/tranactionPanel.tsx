"use client";

import Button from "../ui/button";

export type Tabs = "Expense" | "Income" | "Transfer";

const TranactionPanel = ({
  setCurrentTab,
}: {
  setCurrentTab: (tab: Tabs) => void;
}) => {
  function handleActiveTab(e) {
    // e.preventDefault();
    setCurrentTab(e.currentTarget.id);
  }

  return (
    <div className="w-full p-1 flex justify-between items-center border border-gray-200-200 rounded-full mt-3 ">
      <Button
        variant="primary"
        id="Expense"
        shape="pill"
        size="small"
        className="bg-transparent w-full hover:bg-zinc-800 active:bg-zinc-800"
        onClick={(e) => handleActiveTab(e)}
      >
        Expense
      </Button>
      <Button
        variant="primary"
        id="Income"
        shape="pill"
        size="small"
        className="bg-transparent w-full hover:bg-zinc-800 active:bg-zinc-800"
        onClick={(e) => handleActiveTab(e)}
      >
        Income
      </Button>
      <Button
        variant="primary"
        id="Transfer"
        shape="pill"
        size="small"
        className="bg-transparent w-full hover:bg-zinc-800 active:bg-zinc-800"
        onClick={(e) => handleActiveTab(e)}
      >
        Transfer
      </Button>
    </div>
  );
};

export default TranactionPanel;
