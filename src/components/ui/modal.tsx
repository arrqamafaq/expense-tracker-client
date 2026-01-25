"use client";

import { IconX } from "@tabler/icons-react";
import { useEffect, useId, useRef } from "react";
import Button from "./button";

interface ModalProps {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}

// render it only when it should be open, native dialog handles focus and Escape key
const Modal = ({ title, children, onClose }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        // file inputs also fire a bubbling cancel event
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-xl border border-line bg-surface text-ink backdrop:bg-black/50"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-surface py-3 pr-3 pl-5">
        <h2 id={titleId} className="text-lg font-semibold">
          {title}
        </h2>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Close"
          onClick={onClose}
        >
          <IconX size={20} />
        </Button>
      </div>
      <div className="px-5 pt-1 pb-5">{children}</div>
    </dialog>
  );
};

export default Modal;
