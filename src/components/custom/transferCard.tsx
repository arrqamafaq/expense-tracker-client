import { AddTransferResponse } from "@/schema/transfer/models/responseModels";
import { IconDotsVertical } from "@tabler/icons-react";

const TransferCard = ({ transfer }: { transfer: AddTransferResponse }) => {
  return (
    <div className="w-full flex items-center justify-between gap-4 px-6 py-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800">
      <div className="flex justify-center items-center w-11 h-11 rounded-b-full rounded-full bg-zinc-800  text-base">
        T
      </div>
      <div className="flex-1">
        <div className="flex-1 font-semibold text-lg text-slate-100">
          {transfer.amount}
        </div>
        <div className="flex items-end gap-2">
          {/* <div className="text-sm font-light text-slate-300 ">Transfer</div> */}
          <div className="text-xs text-zinc-500">Transfer</div>
        </div>
      </div>

      <div className="flex">
        <IconDotsVertical stroke={2} size={16} />
      </div>
    </div>
  );
};

export default TransferCard;
