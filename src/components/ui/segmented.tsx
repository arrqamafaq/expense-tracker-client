import { cn } from "@/lib/cn";

interface SegmentedProps<T> {
  label: string;
  options: { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

const Segmented = <T extends string | number | null>({
  label,
  options,
  value,
  onChange,
  className,
}: SegmentedProps<T>) => {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex rounded-lg bg-sunken p-1", className)}
    >
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(
            "h-9 flex-1 rounded-md px-1 text-sm font-medium sm:px-4",
            option.value === value
              ? "bg-surface text-ink shadow-xs"
              : "text-muted hover:text-ink",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default Segmented;
