"use client";

import { useEffect, useState } from "react";
import { AddTransferResponse } from "@/schema/transfer/models/responseModels";
import { GetAllTransfers } from "@/core/services/transaction/transferService";
import TransferCard from "../custom/transferCard";

const GetTransfersPage = () => {
  const [transfers, setTransfers] = useState<AddTransferResponse[]>([]);

  useEffect(() => {
    const getTransfers = async () => {
      const data = await GetAllTransfers({ params: {} });
      if (data.isSuccess) setTransfers(data.data);
    };
    getTransfers();
  }, []);

  return (
    <div className="flex flex-col gap-3">
      {transfers.map((item, index) => (
        <TransferCard key={index} transfer={item} />
      ))}
    </div>
  );
};

export default GetTransfersPage;
