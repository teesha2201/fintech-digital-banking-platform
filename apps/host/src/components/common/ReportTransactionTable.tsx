
import type { ReportTransaction } from "../../types/report";

type ReportTransactionTableProps = {
  transactions: ReportTransaction[];
};

function ReportTransactionTable({
  transactions,
}: ReportTransactionTableProps) {
  const containerClasses =
    "overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm";

  const headingClasses =
    "border-b border-slate-200 p-5 text-lg font-semibold text-slate-800";

  const tableClasses = "w-full min-w-[850px] text-left text-sm";

  const headerClasses =
    "bg-slate-50 text-xs uppercase tracking-wide text-slate-500";

  const getAmountClasses = (type: ReportTransaction["type"]) =>
    `font-semibold ${
      type === "Income" ? "text-green-600" : "text-red-600"
    }`;

  const getStatusClasses = (status: ReportTransaction["status"]) => {
    const statusStyles = {
      Completed: "bg-green-100 text-green-700",
      Pending: "bg-yellow-100 text-yellow-700",
      Failed: "bg-red-100 text-red-700",
    };

    return `rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`;
  };

  const formatCurrency = (amount: number) =>
    amount.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });

  return (
    <div className={containerClasses}>
      <div className={headingClasses}>
        <h2>Transaction Report</h2>
        <p className="mt-1 text-sm font-normal text-slate-500">
          Detailed income and expense transactions
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className={tableClasses}>
          <thead className={headerClasses}>
            <tr>
              <th className="px-5 py-4">Transaction ID</th>
              <th className="px-5 py-4">Description</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {transactions.length > 0 ? (
              transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="transition-colors hover:bg-slate-50"
                >
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {transaction.transactionId}
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {transaction.description}
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    {transaction.category}
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    {new Date(transaction.date).toLocaleDateString("en-IN")}
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    {transaction.type}
                  </td>

                  <td className={`px-5 py-4 ${getAmountClasses(transaction.type)}`}>
                    {transaction.type === "Income" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </td>

                  <td className="px-5 py-4">
                    <span className={getStatusClasses(transaction.status)}>
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-8 text-center text-slate-500"
                >
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ReportTransactionTable;
