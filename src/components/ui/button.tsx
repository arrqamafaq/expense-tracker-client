import { cn } from "@/lib/cn";
import { IconLoader2 } from "@tabler/icons-react";
import { ComponentProps } from "react";

const baseStyle =
  "inline-flex w-fit select-none items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:pointer-events-none disabled:opacity-50";

const variantStyles = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border border-line bg-surface text-ink hover:bg-sunken",
  danger: "bg-danger text-on-danger hover:bg-danger-hover",
  ghost: "text-muted hover:bg-sunken hover:text-ink",
};

const sizeStyles = {
  regular: "h-11 px-5 text-sm",
  small: "h-10 px-4 text-sm",
  icon: "size-10",
};

interface ButtonProps extends ComponentProps<"button"> {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
  isLoading?: boolean;
}

const Button = ({
  children,
  variant = "primary",
  size = "regular",
  isLoading = false,
  disabled,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      disabled={isLoading || disabled}
      className={cn(
        baseStyle,
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {isLoading && <IconLoader2 size={16} className="animate-spin" />}
      {children}
    </button>
  );
};

export default Button;
