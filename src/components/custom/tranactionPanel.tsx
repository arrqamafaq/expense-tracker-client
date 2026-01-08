"use client";

import Button from "../ui/button";

export type Tabs = "Expense" | "Income" | "Transfer" | "Loan";

const panelTabs: Tabs[] = ["Expense", "Income", "Transfer", "Loan"];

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
      {panelTabs.map((tab, index) => (
        <Button
          key={index}
          id={tab}
          shape="pill"
          size="small"
          className="bg-transparent w-full hover:bg-zinc-800 active:bg-zinc-800"
          onClick={(e) => handleActiveTab(e)}
        >
          {tab}
        </Button>
      ))}
    </div>
  );
};

export default TranactionPanel;
