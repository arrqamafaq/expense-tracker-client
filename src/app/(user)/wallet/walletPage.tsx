"use client";

import WalletCard, { WalletCardType } from "@/components/custom/walletCard";
import WalletModal from "@/components/custom/walletModal";
import Button from "@/components/ui/button";
import { useState } from "react";

const data: WalletCardType[] = [
  {
    accountHoldersName: "Arqam Afaq",
    accountNumber: "**** **** **** 1052",
    bankName: "Bank Of America",
    currentBalance: "15245",
  },
  {
    accountHoldersName: "Sarah Johnson",
    accountNumber: "**** **** **** 8391",
    bankName: "Chase Bank",
    currentBalance: "9840",
  },
  {
    accountHoldersName: "Michael Lee",
    accountNumber: "**** **** **** 4726",
    bankName: "Wells Fargo",
    currentBalance: "23110",
  },
  {
    accountHoldersName: "Maryam Khan",
    accountNumber: "**** **** **** 6603",
    bankName: "Citibank",
    currentBalance: "5475",
  },
  {
    accountHoldersName: "Daniel Martinez",
    accountNumber: "**** **** **** 1189",
    bankName: "Capital One",
    currentBalance: "18990",
  },
];

const WalletPage = () => {
  const [wallet, setWallet] = useState<boolean>();

  function openWallet() {
    setWallet(!wallet);
    console.log(wallet);
  }

  return (
    <div>
      <header className="w-full flex justify-between items-center mb-4">
        <p className="text-xl font-bold">Wallet</p>
        <Button variant="secondary" size="small" onClick={openWallet}>
          Create Wallet
        </Button>
      </header>

      <section id="sliding-cards" className="flex gap-6 flex-wrap">
        {data.map((item, index) => (
          <WalletCard data={item} key={index} />
        ))}

        {wallet ? <WalletModal /> : ""}
      </section>
    </div>
  );
};

export default WalletPage;
