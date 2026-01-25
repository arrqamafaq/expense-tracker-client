import WalletForm from "@/app/(user)/wallet/walletForm";
import Modal from "../ui/modal";

const WalletModal = ({ onClose }: { onClose: () => void }) => {
  return (
    <Modal title="Add Wallet" onClose={onClose}>
      <WalletForm />
    </Modal>
  );
};

export default WalletModal;
