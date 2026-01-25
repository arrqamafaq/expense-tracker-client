import { cn } from "@/lib/cn";
import { ComponentProps } from "react";

const Card = ({ className, ...props }: ComponentProps<"div">) => {
  return (
    <div
      className={cn("rounded-xl border border-line bg-surface", className)}
      {...props}
    />
  );
};

export default Card;
