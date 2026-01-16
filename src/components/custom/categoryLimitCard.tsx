import { CategoryLimitResponse } from "@/schema/category/models/responseModels";

interface Props {
  category: CategoryLimitResponse;
}

const CategoryLimitCard = ({ category }: Props) => {
  const remaining = category.limit - category.quotaSpent;
  const percentage = Math.min(
    (category.quotaSpent / category.limit) * 100,
    100
  );

  return (
    <div className="w-full bg-zinc-900 rounded-xl px-6 py-2 flex items-center gap-2">
      {/* Icon */}
      <div className="w-11 h-11 flex items-center justify-center rounded-full bg-zinc-800 text-base">
        {category.icon}
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-2">
          <p className="text-white font-medium text-sm">{category.name}</p>
          <p className="text-zinc-300 text-xs">{remaining.toFixed(2)} left</p>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1 bg-zinc-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-white"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default CategoryLimitCard;
