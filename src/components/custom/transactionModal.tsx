import React from "react";
import Modal from "../ui/modal";
import TranactionPanel from "./tranactionPanel";

const TransactionModal = () => {
  return (
    <div className="max-w-xl">
      <Modal title="Add Transaction">
        <TranactionPanel />
      </Modal>
    </div>
  );
};

export default TransactionModal;
