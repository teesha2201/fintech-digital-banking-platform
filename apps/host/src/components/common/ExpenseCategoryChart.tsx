
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import type { ExpenseCategory } from "../../types/report";

type ExpenseCategoryChartProps = {
  data: ExpenseCategory[];
};

const chartColors = [
  "#2563eb",
  "#f97316",
  "#16a34a",
  "#a855f7",
  "#eab308",
];

function ExpenseCategoryChart({ data }: ExpenseCategoryChartProps) {
  const containerClasses =
    "rounded-xl border border-slate-200 bg-white p-5 shadow-sm";

  const titleClasses =
    "mb-5 text-lg font-semibold text-slate-800";

  const chartContainerClasses = "h-80 w-full";

  return (
    <div className={containerClasses}>
      <h2 className={titleClasses}>
        Expense Category Breakdown
      </h2>

      <div className={chartContainerClasses}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="amount"
              nameKey="category"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={105}
              paddingAngle={3}
              label={({ name, percent }) =>
                `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`
              }
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.category}
                  fill={chartColors[index % chartColors.length]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) =>
                `₹${Number(value).toLocaleString("en-IN")}`
              }
            />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ExpenseCategoryChart;
