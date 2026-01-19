"use client";

import WalletCard from "@/components/custom/walletCard";
import WalletModal from "@/components/custom/walletModal";
import Button from "@/components/ui/button";
import { GetWallets } from "@/core/services/wallet/walletService";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";
import useSidebarStore from "@/store/use-sidebar-store";
import { IconLayoutSidebarInactive } from "@tabler/icons-react";
import { useEffect, useState } from "react";

// const data: WalletCardType[] = [
//   {
//     accountHoldersName: "Arqam Afaq",
//     accountNumber: "**** **** **** 1052",
//     bankName: "Bank Of America",
//     currentBalance: "15245",
//   },
//   {
//     accountHoldersName: "Sarah Johnson",
//     accountNumber: "**** **** **** 8391",
//     bankName: "Chase Bank",
//     currentBalance: "9840",
//   },
//   {
//     accountHoldersName: "Michael Lee",
//     accountNumber: "**** **** **** 4726",
//     bankName: "Wells Fargo",
//     currentBalance: "23110",
//   },
//   {
//     accountHoldersName: "Maryam Khan",
//     accountNumber: "**** **** **** 6603",
//     bankName: "Citibank",
//     currentBalance: "5475",
//   },
//   {
//     accountHoldersName: "Daniel Martinez",
//     accountNumber: "**** **** **** 1189",
//     bankName: "Capital One",
//     currentBalance: "18990",
//   },
// ];

const WalletPage = () => {
  const [wallet, setWallet] = useState<boolean>();

  const [wallets, setWallets] = useState<AddWalletResponse[]>([]);

    const { open, isOpen } = useSidebarStore();


  useEffect(() => {
    const fetchWallets = async () => {
      const data = await GetWallets();

      if (data.isSuccess) {
        setWallets(data.data);
      }
    };

    fetchWallets();
  }, []);

  function openWallet() {
    setWallet(!wallet);
    console.log(wallet);
  }

  return (
    <div>
      <header className="w-full flex justify-between items-center mb-4">
        <div className="flex items-center gap-1">
          {!isOpen && (
          <button
            onClick={open}
            className="p-2 rounded-md hover:bg-zinc-700 cursor-pointer"
          >
            <IconLayoutSidebarInactive size={16} />
          </button>
          )}
        <p className="text-xl font-bold">Wallet</p>
        </div>
        <Button variant="secondary" size="small" onClick={openWallet}>
          Create Wallet
        </Button>
      </header>

      <section id="sliding-cards" className="flex gap-6 flex-wrap">
        {wallets.map((item, index) => (
          <WalletCard data={item} key={index} />
        ))}

        {wallet ? <WalletModal /> : ""}
      </section>
    </div>
  );
};

export default WalletPage;
