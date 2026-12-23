
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import type { MonthlyReport } from "../../types/report";

type IncomeExpenseChartProps = {
  data?: MonthlyReport[];
};

const defaultChartData: MonthlyReport[] = [
  { month: "Jul", income: 45000, expenses: 22000 },
  { month: "Aug", income: 52000, expenses: 28000 },
  { month: "Sep", income: 48000, expenses: 25000 },
  { month: "Oct", income: 60000, expenses: 30000 },
  { month: "Nov", income: 55000, expenses: 27000 },
  { month: "Dec", income: 65000, expenses: 24500 },
];

function IncomeExpenseChart({
  data = defaultChartData,
}: IncomeExpenseChartProps) {
  const containerClasses =
    "rounded-xl border border-slate-200 bg-white p-5 shadow-sm";

  const titleClasses =
    "mb-5 text-lg font-semibold text-slate-800";

  const chartContainerClasses = "h-80 w-full";

  return (
    <div className={containerClasses}>
      <h2 className={titleClasses}>
        Income vs Expenses
      </h2>

      <div className={chartContainerClasses}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />

            <Bar
              dataKey="income"
              name="Income"
              fill="#2563eb"
              radius={[5, 5, 0, 0]}
            />

            <Bar
              dataKey="expenses"
              name="Expenses"
              fill="#f97316"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default IncomeExpenseChart;
