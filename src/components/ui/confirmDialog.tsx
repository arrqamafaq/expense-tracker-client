"use client";

import { Result } from "@/core/utils/resultResponse";
import { useState } from "react";
import Button from "./button";
import { FormMessage } from "./feedback";
import Modal from "./modal";

interface ConfirmDialogProps {
  title: string;
  description: string;
  onConfirm: () => Promise<Result<unknown>>;
  onClose: () => void;
  onDeleted: () => void;
}

const ConfirmDialog = ({
  title,
  description,
  onConfirm,
  onClose,
  onDeleted,
}: ConfirmDialogProps) => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(false);

  async function handleConfirm() {
    setLoading(true);
    const res = await onConfirm();

    if (res.isSuccess) {
      onDeleted();
    } else {
      setError(res.problemDetails.title);
      setLoading(false);
    }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <p className="mb-5 text-sm text-muted">{description}</p>
      <FormMessage message={error} />
      <div className="mt-5 flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="button"
          variant="danger"
          isLoading={isLoading}
          onClick={handleConfirm}
        >
          Delete
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
