
export type MonthlyReport = {
  month: string;
  income: number;
  expenses: number;
};

export type ExpenseCategory = {
  category: string;
  amount: number;
  percentage: number;
};

export type ReportTransaction = {
  id: number;
  transactionId: string;
  description: string;
  category: string;
  date: string;
  type: "Income" | "Expense";
  amount: number;
  status: "Completed" | "Pending" | "Failed";
};
