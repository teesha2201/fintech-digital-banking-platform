import { useEffect, useState } from "react";
import SummaryCard from "../components/common/SummaryCard";
import { dashboardIcons } from "../constants/icons";
import { monthlyReports, monthlyExpenseCategories, reportTransactions } from "../constants/reportData";
import IncomeExpenseChart from "../components/common/IncomeExpenseChart";
import ExpenseCategoryChart from "../components/common/ExpenseCategoryChart";
import ReportTransactionTable from "../components/common/ReportTransactionTable";
import { ReportTransaction } from "../types/report";
import { exportToCSV } from "../utils/exportToCSV";

function Reports() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("Dec");
  const [selectedStatus, setSelectedStatus] = useState<
    ReportTransaction["status"] | "all"
  >("all");

  const selectedReport = monthlyReports.find(
    (report) => report.month === selectedMonth
  ) ?? monthlyReports[monthlyReports.length - 1];

  const filteredTransactions = reportTransactions.filter((transaction) => {
    const transactionMonth = new Date(transaction.date).toLocaleString(
      "en-US",
      { month: "short" }
    );

    const matchesMonth = transactionMonth === selectedMonth;

    const searchValue = searchTerm.toLowerCase().trim();

    const matchesSearch =
      transaction.transactionId.toLowerCase().includes(searchValue) ||
      transaction.description.toLowerCase().includes(searchValue) ||
      transaction.category.toLowerCase().includes(searchValue);

    const matchesStatus =
      selectedStatus === "all" || transaction.status === selectedStatus;

    return matchesMonth && matchesSearch && matchesStatus;
  });

  const selectedExpenseCategories = monthlyExpenseCategories[selectedMonth] ?? [];
  const totalIncome = selectedReport.income;
  const totalExpenses = selectedReport.expenses;
  const netSavings = totalIncome - totalExpenses;

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTransactions = filteredTransactions.slice(
    startIndex,
    endIndex
  );

  const formatCurrency = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  const summaryCards = [
    {
      title: "Total Income",
      amount: formatCurrency(totalIncome),
      change: `${selectedMonth} 2026 overview`,
      changeType: "positive" as const,
      icon: dashboardIcons.MonthlyIncome,
    },
    {
      title: "Total Expenses",
      amount: formatCurrency(totalExpenses),
      change: `${selectedMonth} 2026 overview`,
      changeType: "negative" as const,
      icon: dashboardIcons.MonthlyExpenses,
    },
    {
      title: "Net Savings",
      amount: formatCurrency(netSavings),
      change: `${selectedMonth} 2026 overview`,
      changeType: "positive" as const,
      icon: dashboardIcons.TotalBalance,
    },
  ];
  const handleExportCSV = () => {
    const headers = [
      { key: "transactionId", label: "Transaction ID" },
      { key: "description", label: "Description" },
      { key: "category", label: "Category" },
      { key: "date", label: "Date" },
      { key: "type", label: "Type" },
      { key: "amount", label: "Amount" },
      { key: "status", label: "Status" },
    ] as const;

    exportToCSV(
      filteredTransactions,
      headers,
      `transactions-${selectedMonth}-2026.csv`
    );
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedMonth, searchTerm, selectedStatus]);

  const pageClasses = "flex flex-col gap-6";
  const headingClasses = "text-2xl font-bold text-slate-800";
  const descriptionClasses = "mt-1 text-sm text-slate-500";
  const summaryGridClasses = "grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3";
  // Filter styles
  const filterContainerClasses = "flex flex-wrap items-center justify-between gap-3";
  const filterLabelClasses = "text-sm font-medium text-slate-600";
  //   const filterSelectClasses = `
  //   w-full rounded-lg border border-slate-300 bg-white
  //   px-4 py-3 text-sm text-slate-700 outline-none
  //   focus:border-blue-500 focus:ring-2 focus:ring-blue-100
  //   sm:max-w-[180px]
  // `;

  const filterSelectClasses = `
  w-full rounded-lg border border-slate-300 bg-white
  px-4 py-3 text-sm text-slate-700 outline-none
  transition-all cursor-pointer
  focus:border-blue-500 focus:ring-2 focus:ring-blue-100
  sm:w-[180px] sm:shrink-0
`;
  const searchSectionClasses = `flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between`;
  const searchInputClasses = `w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:min-w-[280px] sm:flex-1 xl:w-[380px] xl:flex-none`;
  const transactionControlsClasses = ` grid w-full grid-cols-1 gap-3 xl:w-auto xl:grid-cols-[380px_180px_120px]`;
  const exportButtonClasses = `flex min-h-[44px] w-full shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-[120px]`;
  const paginationContainerClasses ="flex flex-col items-center justify-between gap-3 sm:flex-row";
  const paginationControlsClasses = "flex items-center gap-2";
  const paginationButtonClasses = `rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40`;
  const paginationInfoClasses = "text-sm text-slate-500";

  const paginationPageTextClasses = "text-sm text-slate-600";

  return (
    <div className={pageClasses}>
      <div>
        <h1 className={headingClasses}>Reports & Analytics</h1>
        <p className={descriptionClasses}>
          Track your income, expenses and financial performance.
        </p>
      </div>
      <div className={filterContainerClasses}>
        <p className={filterLabelClasses}>Select reporting month</p>

        <select
          value={selectedMonth}
          onChange={(event) => setSelectedMonth(event.target.value)}
          className={filterSelectClasses}
        >
          {monthlyReports.map((report) => (
            <option key={report.month} value={report.month}>
              {report.month} 2026
            </option>
          ))}
        </select>
      </div>

      <div className={summaryGridClasses}>
        {summaryCards.map((card) => (
          <SummaryCard key={card.title} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <IncomeExpenseChart data={monthlyReports} />
        <ExpenseCategoryChart data={selectedExpenseCategories} />
      </div>
      <div className={searchSectionClasses}>
        <h2 className="text-lg font-semibold text-slate-800">
          Transaction History
        </h2>

        <div className={transactionControlsClasses}>
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className={searchInputClasses}
          />

          <select
            value={selectedStatus}
            onChange={(event) =>
              setSelectedStatus(
                event.target.value as ReportTransaction["status"] | "all"
              )
            }
            className={filterSelectClasses}
          >
            <option value="all">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>

          <button
            type="button"
            onClick={handleExportCSV}
            disabled={filteredTransactions.length === 0}
            className={exportButtonClasses}
          >
            Export CSV
          </button>
        </div>
      </div>
      <ReportTransactionTable transactions={paginatedTransactions} />
      <div className={paginationContainerClasses}>
        <p className={paginationInfoClasses}>
          Showing {filteredTransactions.length === 0 ? 0 : startIndex + 1}
          {" - "}
          {Math.min(startIndex + itemsPerPage, filteredTransactions.length)}
          {" of "}
          {filteredTransactions.length} transactions
        </p>

        <div className={paginationControlsClasses}>
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
            className={paginationButtonClasses}
          >
            Previous
          </button>

          <span className={paginationPageTextClasses}>
            Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
          </span>

          <button
            type="button"
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage >= totalPages}
            className={paginationButtonClasses}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Reports;
