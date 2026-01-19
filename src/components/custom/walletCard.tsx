import { IconNavigationDollar } from "@tabler/icons-react";
import Card from "../ui/card";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";

// export interface WalletCardType {
//   bankName: string;
//   accountHoldersName: string;
//   accountNumber: string;
//   currentBalance: string;
// }

interface WalletCardProp {
  data: AddWalletResponse;
}

const WalletCard = ({ data }: WalletCardProp) => {
  return (
    <div className="w-full shrink-0 max-w-sm">
      <Card
        variant="outlined"
        clickable
        className="
          w-full
          aspect-[1.586/1]
          p-6
          items-start
          justify-between
          gap-0
          rounded-2xl
          bg-linear-to-br from-zinc-900 via-zinc-800 to-zinc-950
          shadow-lg
        "
      >
        {/* Top */}
        <div>
          <div className="flex w-full items-center justify-between">
            <p className="text-sm uppercase tracking-wide text-zinc-300">
              {data.bankName}
            </p>

            <span className="text-xs opacity-70">
              <IconNavigationDollar stroke={2} />
            </span>
          </div>

          {/* Card number */}
          <p className="mt-6 font-mono text-lg tracking-widest">
            {data.accountNumber}
          </p>
        </div>

        {/* Bottom */}
        <div className="flex w-full items-end justify-between">
          <div>
            <p className="text-xs text-zinc-400">Card Holder</p>
            <p className="text-sm tracking-wide">{data.accountHolderName}</p>
          </div>

          <div className="text-right">
            <p className="text-xs text-zinc-400">Balance</p>
            <p className="text-lg font-medium">{data.totalMoney} USD</p>
          </div>
        </div>

        {/*Branding*/}
        <div className="mt-22 text-end">
          <span className="text-xs opacity-70">EXPENSE-TRACKER</span>
        </div>
      </Card>
    </div>
  );
};

export default WalletCard;
