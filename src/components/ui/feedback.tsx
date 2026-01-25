import { cn } from "@/lib/cn";
import { IconLoader2 } from "@tabler/icons-react";
import Button from "./button";

interface FormMessageProps {
  message: string | null;
  isSuccess?: boolean;
}

export const FormMessage = ({ message, isSuccess }: FormMessageProps) => {
  if (!message) return null;

  return (
    <p
      role={isSuccess ? "status" : "alert"}
      className={cn(
        "w-full rounded-lg px-4 py-2.5 text-sm",
        isSuccess ? "bg-accent-soft text-accent" : "bg-danger-soft text-danger",
      )}
    >
      {message}
    </p>
  );
};

export const Loading = () => (
  <div
    role="status"
    className="flex items-center justify-center gap-2 py-12 text-sm text-muted"
  >
    <IconLoader2 size={18} className="animate-spin" />
    Loading
  </div>
);

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export const ErrorState = ({ message, onRetry }: ErrorStateProps) => (
  <div
    role="alert"
    className="flex flex-col items-center gap-4 px-4 py-12 text-center text-sm"
  >
    <p className="text-danger">{message}</p>
    <Button type="button" variant="secondary" size="small" onClick={onRetry}>
      Try again
    </Button>
  </div>
);

interface EmptyStateProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export const EmptyState = ({
  title,
  description,
  children,
}: EmptyStateProps) => (
  <div className="flex flex-col items-center px-4 py-12 text-center">
    <p className="font-medium">{title}</p>
    <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>
    {children && <div className="mt-4">{children}</div>}
  </div>
);
