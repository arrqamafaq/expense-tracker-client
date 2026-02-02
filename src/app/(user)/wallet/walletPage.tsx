"use client";

import WalletCard from "@/components/custom/walletCard";
import Button from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirmDialog";
import { EmptyState, ErrorState, Loading } from "@/components/ui/feedback";
import Modal from "@/components/ui/modal";
import PageHeader from "@/components/ui/pageHeader";
import { DeleteWallet, GetWallets } from "@/core/services/wallet/walletService";
import useFetch from "@/hooks/use-fetch";
import { AddWalletResponse } from "@/schema/wallet/models/responseModels";
import { useState } from "react";
import WalletForm from "./walletForm";

type Dialog =
  | { type: "add" }
  | { type: "edit" | "delete"; wallet: AddWalletResponse };

const WalletPage = () => {
  const { data: wallets, error, isLoading, reload } = useFetch(GetWallets);
  const [dialog, setDialog] = useState<Dialog | null>(null);

  const close = () => setDialog(null);

  function closeAndReload() {
    close();
    reload();
  }

  return (
    <>
      <PageHeader title="Wallets">
        <Button
          type="button"
          size="small"
          onClick={() => setDialog({ type: "add" })}
        >
          Add wallet
        </Button>
      </PageHeader>

      {isLoading && <Loading />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {wallets?.length === 0 && (
        <EmptyState
          title="No wallets yet"
          description="Add a bank account or cash wallet to start recording transactions."
        />
      )}

      {wallets && (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wallets.map((wallet) => (
            <WalletCard
              key={wallet.id}
              data={wallet}
              onEdit={() => setDialog({ type: "edit", wallet })}
              onDelete={() => setDialog({ type: "delete", wallet })}
            />
          ))}
        </section>
      )}

      {dialog?.type === "add" && (
        <Modal title="Add wallet" onClose={close}>
          <WalletForm onSaved={closeAndReload} />
        </Modal>
      )}
      {dialog?.type === "edit" && (
        <Modal title="Edit wallet" onClose={close}>
          <WalletForm wallet={dialog.wallet} onSaved={closeAndReload} />
        </Modal>
      )}
      {dialog?.type === "delete" && (
        <ConfirmDialog
          title={`Delete ${dialog.wallet.bankName}?`}
          description="Its balance is removed from your total. Past transactions are kept."
          onConfirm={() => DeleteWallet(dialog.wallet.id)}
          onClose={close}
          onDeleted={closeAndReload}
        />
      )}
    </>
  );
};

export default WalletPage;
