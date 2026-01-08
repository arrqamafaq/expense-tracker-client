"use client";

import Button from "../ui/button";

export type Tabs = "Expense" | "Income" | "Transfer" | "Loan";

const panelTabs: Tabs[] = ["Expense", "Income", "Transfer", "Loan"];

interface TransactionPanelProps {
  currentTab: string;
  setCurrentTab: (tab: Tabs) => void;
}

const TranactionPanel = ({
  currentTab,
  setCurrentTab,
}: TransactionPanelProps) => {
  return (
    <div className="w-full p-1 flex justify-between items-center border border-gray-200-200 rounded-full mt-3 ">
      {panelTabs.map((tab, index) => {
        const isActive = tab === currentTab;

        return (
          <Button
            key={index}
            variant={isActive ? "secondary" : "primary"}
            id={tab}
            shape="pill"
            size="small"
            className="w-full"
            onClick={() => setCurrentTab(tab)}
          >
            {tab}
          </Button>
        );
      })}
    </div>
  );
};

export default TranactionPanel;
