import CategoryForm from "@/app/(user)/category/forms/categoryForm";
import Modal from "../ui/modal";

const CategoryModal = () => {
  return (
    <div className="max-w-xl">
      <Modal title="Add Wallet" button>
        <CategoryForm />
      </Modal>
    </div>
  );
};

export default CategoryModal;
