import { FC } from "react";
import { FilterType } from "../types/todo";

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export const TodoFilter: FC<TodoFilterProps> = ({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}) => {
  const filters: FilterType[] = ["all", "active", "completed"];

  return (
    <div className="mt-6 space-y-4">
      <div className="flex gap-2" data-testid="filter-buttons">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === f
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
            data-testid={`filter-${f}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center bg-gray-100 p-4 rounded-lg">
        <div className="text-sm text-gray-600" data-testid="todo-stats">
          <span className="font-semibold">{activeCount}</span> active,{" "}
          <span className="font-semibold">{completedCount}</span> completed
        </div>
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-sm text-red-500 hover:text-red-700 transition-colors"
            data-testid="clear-completed"
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
};
