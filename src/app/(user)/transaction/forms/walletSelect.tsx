import { SelectField } from "@/components/ui/field";
import { formatMoney } from "@/lib/format";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";
import { ComponentProps } from "react";

interface Props extends ComponentProps<"select"> {
  id: string;
  label: string;
  error?: string;
  wallets: AddWalletResponse[];
}

const WalletSelect = ({ wallets, ...props }: Props) => {
  return (
    <SelectField {...props}>
      <option value="">Select wallet</option>
      {wallets.map((wallet) => (
        <option key={wallet.id} value={wallet.id}>
          {wallet.bankName} {wallet.accountNumber} (
          {formatMoney(wallet.totalMoney)})
        </option>
      ))}
    </SelectField>
  );
};

export default WalletSelect;
