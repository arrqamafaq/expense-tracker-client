import { LoanType } from "@/enums/enums";
import { cn } from "@/lib/cn";
import { AddLoanResponse } from "@/schema/loan/models/responseModels";
import { IconDotsVertical } from "@tabler/icons-react";

const LoanCard = ({ loan }: { loan: AddLoanResponse }) => {
  console.log(loan);

  const baseClass = "flex-1 font-semibold text-lg text-slate-300";
  const borrowedClass = "text-green-500";
  const lentClass = "text-red-500";

  const combinedClass =
    loan.loanType == LoanType.Borrowed
      ? `${borrowedClass}`
      : loan.loanType == LoanType.Lent
      ? `${lentClass}`
      : "";
  return (
    <div className="w-full flex items-center justify-between gap-4 px-6 py-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800">
      <div className="flex w-11 h-11 rounded-b-full items-center justify-center rounded-full bg-zinc-800  text-base">
        L
      </div>
      <div className="flex-1">
        <div className={cn(baseClass, combinedClass)}>{loan.amount}</div>
        <div className="flex items-end gap-2">
          <div className="text-sm font-light text-slate-300 ">
            {LoanType[loan.loanType]}
          </div>
          <div className="text-xs text-zinc-500">Loan</div>
        </div>
      </div>

      <div className="flex">
        <IconDotsVertical stroke={2} size={16} />
      </div>
    </div>
  );
};

export default LoanCard;
