import { formatMoney } from "@/lib/format";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";
import Card from "../ui/card";
import RowActions from "../ui/rowActions";

interface WalletCardProp {
  data: AddWalletResponse;
  onEdit: () => void;
  onDelete: () => void;
}

const WalletCard = ({ data, onEdit, onDelete }: WalletCardProp) => {
  return (
    <Card className="flex flex-col gap-8 p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="truncate font-medium">{data.bankName}</h2>
          <p className="truncate text-sm text-muted">
            {data.accountHolderName}, ending {data.accountNumber}
          </p>
        </div>
        <div className="-mt-2 -mr-2">
          <RowActions name={data.bankName} onEdit={onEdit} onDelete={onDelete} />
        </div>
      </div>
      <p className="text-2xl font-semibold tracking-tight break-all tabular-nums">
        {formatMoney(data.totalMoney)}
      </p>
    </Card>
  );
};

export default WalletCard;
