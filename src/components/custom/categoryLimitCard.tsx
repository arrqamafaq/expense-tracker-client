import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format";
import { CategoryLimitResponse } from "@/schema/category/models/responseModels";

interface Props {
  category: CategoryLimitResponse;
}

const CategoryLimitCard = ({ category }: Props) => {
  const remaining = category.limit - category.quotaSpent;
  const percentage = Math.min(
    (category.quotaSpent / category.limit) * 100,
    100,
  );
  const isOver = remaining < 0;

  return (
    <li className="px-4 py-3">
      <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
        <span className="min-w-0 truncate font-medium">
          <span aria-hidden>{category.icon}</span> {category.name}
        </span>
        <span
          className={cn(
            "shrink-0 tabular-nums",
            isOver ? "text-danger" : "text-muted",
          )}
        >
          {formatMoney(Math.abs(remaining))} {isOver ? "over" : "left"}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={`${category.name} limit used`}
        aria-valuenow={Math.round(percentage)}
        className="h-1.5 overflow-hidden rounded-full bg-sunken"
      >
        <div
          className={cn("h-full rounded-full", isOver ? "bg-danger" : "bg-accent")}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </li>
  );
};

export default CategoryLimitCard;
