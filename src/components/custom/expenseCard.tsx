import { TransactionType } from "@/enums/enums";
import { AddExpenseResponse } from "@/schema/expense/models/responseModels";
import { AddIncomeResponse } from "@/schema/income/models/responseModels";
import { IconDotsVertical } from "@tabler/icons-react";

const ExpenseCard = ({ expense }: { expense: AddExpenseResponse }) => {
  return (
    <div className="w-full flex items-center justify-between gap-4 px-6 py-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800">
      <div className="flex p-2 rounded-b-full items-center justify-center rounded-full bg-zinc-800  text-xl">
        🍿
      </div>
      <div className="flex-1">
        <div className="flex-1 font-semibold text-lg text-red-500">
          {expense.amount}
        </div>
        <div className="flex items-end gap-2">
          <div className="text-sm font-light text-slate-300 ">
            {/* {expense.} */}
            Food
          </div>
          <div className="text-xs text-zinc-500">Expense</div>
        </div>
      </div>

      <div className="flex">
        <IconDotsVertical stroke={2} size={16} />
      </div>
    </div>
  );
};

export default ExpenseCard;
