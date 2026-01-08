import { AddWalletRequest } from "../addWalletSchema";

export interface AddWalletResponse extends AddWalletRequest {
  id: string;
}
