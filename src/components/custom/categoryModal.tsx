import CategoryForm from "@/app/(user)/category/forms/categoryForm";
import Modal from "../ui/modal";

const CategoryModal = ({ onClose }: { onClose: () => void }) => {
  return (
    <Modal title="Add Category" onClose={onClose}>
      <CategoryForm />
    </Modal>
  );
};

export default CategoryModal;
