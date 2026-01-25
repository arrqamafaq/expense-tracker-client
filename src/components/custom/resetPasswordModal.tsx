import ResetPasswordForm from "@/app/(auth)/forget-password/resetPasswordForm";
import Modal from "../ui/modal";

const ResetPasswordModal = ({ onClose }: { onClose: () => void }) => {
  return (
    <Modal title="Reset Password" onClose={onClose}>
      <ResetPasswordForm />
    </Modal>
  );
};

export default ResetPasswordModal;
