import Modal from "../ui/modal";
import WalletForm from "@/app/(user)/wallet/walletForm";

const WalletModal = () => {
  return (
    <div className="max-w-xl">
      <Modal title="Add Wallet" button>
        <WalletForm />
      </Modal>
    </div>
  );
};

export default WalletModal;
