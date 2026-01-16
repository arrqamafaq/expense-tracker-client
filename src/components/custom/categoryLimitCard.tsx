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
    <div className="w-full bg-zinc-900 rounded-xl p-4 flex items-center gap-4">
      {/* Icon */}
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-zinc-800 text-2xl">
        {category.icon}
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-2">
          <p className="text-white font-medium">{category.name}</p>
          <p className="text-zinc-300 text-sm">{remaining.toFixed(2)} left</p>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-zinc-700 rounded-full overflow-hidden">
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
