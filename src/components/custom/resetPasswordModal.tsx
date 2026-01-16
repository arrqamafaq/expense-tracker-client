import Modal from "../ui/modal";
import ResetPasswordForm from "@/app/(auth)/forget-password/resetPasswordForm";

const ResetPasswordModal = () => {
  return (
    <div className="max-w-xl">
      <Modal title="Reset Password" button>
        <ResetPasswordForm />
      </Modal>
    </div>
  );
};

export default ResetPasswordModal;
