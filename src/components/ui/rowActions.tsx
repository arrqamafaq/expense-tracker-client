import { IconPencil, IconTrash } from "@tabler/icons-react";
import Button from "./button";

interface RowActionsProps {
  name: string; // what is edited, for screen readers
  onEdit: () => void;
  onDelete: () => void;
}

const RowActions = ({ name, onEdit, onDelete }: RowActionsProps) => {
  return (
    <div className="flex shrink-0">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={`Edit ${name}`}
        onClick={onEdit}
      >
        <IconPencil size={18} />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={`Delete ${name}`}
        className="hover:text-danger"
        onClick={onDelete}
      >
        <IconTrash size={18} />
      </Button>
    </div>
  );
};

export default RowActions;
