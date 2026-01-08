import { cn } from "@/lib/cn";
import { IconLoader3 } from "@tabler/icons-react";
import { ComponentProps } from "react";

const baseStyle =
  "bg-black text-white font-medium cursor-pointer ease-200 select-none w-fit h-min disabled:pointer-events-none  disabled:opacity-50  flex justify-center items-center gap-2";

const variantStyles = {
  primary: "bg-zinc-900 text-white hover:bg-zinc-700",
  secondary:
    "border border-zinc-200 text-zinc-800 bg-white shadow-xs hover:bg-zinc-200",
  error: "bg-red-600 text-white hover:bg-red-700",
  warning: " bg-yellow-500 text-black  hover:bg-yellow-600",
};

const sizeStyles = {
  small: "py-1.5 px-4 text-sm [&_svg]:size-[0.95rem]",
  regular: " py-2 px-5 text-base [&_svg]:size-[1rem]",
  large: "py-3 px-6 text-base [&_svg]:size-[1.25rem]",
};

const shapeStyles = {
  rounded: "rounded-lg",
  pill: "rounded-full",
};

interface ButtonProps extends Omit<ComponentProps<"button">, "prefix"> {
  variant?: "primary" | "secondary" | "error" | "warning";
  size?: "small" | "regular" | "large";
  shape?: "rounded" | "pill";
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  isLoading?: boolean;
}

const Button = ({
  children,
  variant = "primary",
  size = "regular",
  shape = "rounded",
  isLoading = false,
  prefix,
  suffix,
  disabled,
  className = "",
  ...props
}: ButtonProps) => {
  const combinedClasses = cn(
    baseStyle,
    variantStyles[variant],
    sizeStyles[size],
    shapeStyles[shape],
    className
  );
  return (
    <button
      disabled={isLoading || disabled}
      className={combinedClasses}
      {...props}
    >
      {isLoading && <IconLoader3 className="animate-spin" />}
      {prefix && prefix}
      {children}
      {suffix && suffix}
    </button>
  );
};

export default Button;
