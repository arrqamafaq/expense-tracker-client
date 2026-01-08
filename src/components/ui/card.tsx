import { cn } from "@/lib/cn";

const baseStyle =
  "relative w-full aspect-[1.586/1] rounded-2xl p-6 text-white shadow-lg overflow-hidden";

const variantStyles = {
  default: "bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950",
  outlined:
    "border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950",
  ghost: "bg-transparent",
};

interface CardProps {
  children: React.ReactNode;
  variant: "default" | "outlined" | "ghost";
  onClick?: () => void;
  clickable?: boolean;
  className?: string;
}

const Card = ({
  children,
  variant = "default",
  className = "",
  clickable = false,
  onClick,
}: CardProps) => {
  const combinedClass = cn(
    baseStyle,
    variantStyles[variant],
    clickable
      ? "cursor-pointer transition-transform hover:-translate-y-1 hover:shadow-2xl"
      : "",
    className
  );
  return (
    <div className={combinedClass} onClick={onClick}>
      {/* subtle highlight */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent" />
      {children}
    </div>
  );
};

export default Card;
