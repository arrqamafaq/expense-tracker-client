import { AddIncomeResponse } from "@/schema/income/models/responseModels";
import { IconDotsVertical } from "@tabler/icons-react";

const IncomeCard = ({ income }: { income: AddIncomeResponse }) => {
  return (
    <div className="w-full flex items-center justify-between gap-4 px-6 py-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800">
      <div className="flex w-11 h-11 rounded-b-full items-center justify-center rounded-full bg-zinc-800  text-base">
        I
      </div>
      <div className="flex-1">
        <div className="flex-1 font-semibold text-lg text-green-500">
          {income.amount}
        </div>
        <div className="flex items-end gap-2">
          <div className="text-sm font-light text-slate-300 ">
            {income.bankName}
          </div>
          <div className="text-xs text-zinc-500">income</div>
        </div>
      </div>

      <div className="flex">
        <IconDotsVertical stroke={2} size={16} />
      </div>
    </div>
  );
};

export default IncomeCard;
