
import type {
  MonthlyReport,
  ExpenseCategory,
  ReportTransaction,
} from "../types/report";

export const monthlyReports: MonthlyReport[] = [
  { month: "Jul", income: 65000, expenses: 32000 },
  { month: "Aug", income: 72000, expenses: 35000 },
  { month: "Sep", income: 68000, expenses: 38000 },
  { month: "Oct", income: 78000, expenses: 42000 },
  { month: "Nov", income: 75000, expenses: 39000 },
  { month: "Dec", income: 85000, expenses: 45000 },
];

export const expenseCategories: ExpenseCategory[] = [
  { category: "Shopping", amount: 12000, percentage: 30 },
  { category: "Food", amount: 8000, percentage: 20 },
  { category: "Bills", amount: 10000, percentage: 25 },
  { category: "Travel", amount: 6000, percentage: 15 },
  { category: "Others", amount: 4000, percentage: 10 },
];
//below : Why use Record<string, ExpenseCategory[]>?
// It means each month name maps to an array of expense categories. Later, we can retrieve the correct array using monthlyExpenseCategories[selectedMonth].
export const monthlyExpenseCategories: Record<string, ExpenseCategory[]> = {
  Jul: [
    { category: "Shopping", amount: 9000, percentage: 28 },
    { category: "Food", amount: 7000, percentage: 22 },
    { category: "Bills", amount: 8000, percentage: 25 },
    { category: "Travel", amount: 5000, percentage: 16 },
    { category: "Others", amount: 3000, percentage: 9 },
  ],

  Aug: [
    { category: "Shopping", amount: 10000, percentage: 29 },
    { category: "Food", amount: 7500, percentage: 21 },
    { category: "Bills", amount: 8500, percentage: 24 },
    { category: "Travel", amount: 6000, percentage: 17 },
    { category: "Others", amount: 3000, percentage: 9 },
  ],

  Sep: [
    { category: "Shopping", amount: 11000, percentage: 29 },
    { category: "Food", amount: 8000, percentage: 21 },
    { category: "Bills", amount: 9500, percentage: 25 },
    { category: "Travel", amount: 6500, percentage: 17 },
    { category: "Others", amount: 3000, percentage: 8 },
  ],

  Oct: [
    { category: "Shopping", amount: 12000, percentage: 29 },
    { category: "Food", amount: 8500, percentage: 20 },
    { category: "Bills", amount: 10500, percentage: 25 },
    { category: "Travel", amount: 7000, percentage: 17 },
    { category: "Others", amount: 3500, percentage: 9 },
  ],

  Nov: [
    { category: "Shopping", amount: 11500, percentage: 29 },
    { category: "Food", amount: 8000, percentage: 20 },
    { category: "Bills", amount: 10000, percentage: 25 },
    { category: "Travel", amount: 6500, percentage: 16 },
    { category: "Others", amount: 4000, percentage: 10 },
  ],

  Dec: expenseCategories,
};


export const reportTransactions: ReportTransaction[] = [
  {
    id: 1,
    transactionId: "TXN1001",
    description: "Monthly Salary",
    category: "Salary",
    date: "2026-12-01",
    type: "Income",
    amount: 50000,
    status: "Completed",
  },
  {
    id: 2,
    transactionId: "TXN1002",
    description: "Online Shopping",
    category: "Shopping",
    date: "2026-12-03",
    type: "Expense",
    amount: 4500,
    status: "Completed",
  },
  {
    id: 3,
    transactionId: "TXN1003",
    description: "Electricity Bill",
    category: "Bills",
    date: "2026-12-05",
    type: "Expense",
    amount: 2200,
    status: "Completed",
  },
  {
    id: 4,
    transactionId: "TXN1004",
    description: "Freelance Payment",
    category: "Freelance",
    date: "2026-12-08",
    type: "Income",
    amount: 15000,
    status: "Completed",
  },
  {
    id: 5,
    transactionId: "TXN1005",
    description: "Restaurant",
    category: "Food",
    date: "2026-12-10",
    type: "Expense",
    amount: 1800,
    status: "Pending",
  },
  {
    id: 6,
    transactionId: "TXN1006",
    description: "Cab Booking",
    category: "Travel",
    date: "2026-12-12",
    type: "Expense",
    amount: 950,
    status: "Failed",
  },
];
