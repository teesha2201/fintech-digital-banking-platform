
type Transaction = {
  id: number;
  name: string;
  category: string;
  date: string;
  amount: number;
  type: "credit" | "debit";
  status: "Completed" | "Pending" | "Failed";
};

const transactions: Transaction[] = [
  {
    id: 1,
    name: "Salary Credit",
    category: "Income",
    date: "16 Dec 2026",
    amount: 65000,
    type: "credit",
    status: "Completed",
  },
  {
    id: 2,
    name: "Online Shopping",
    category: "Shopping",
    date: "15 Dec 2026",
    amount: 4500,
    type: "debit",
    status: "Completed",
  },
  {
    id: 3,
    name: "Electricity Bill",
    category: "Utilities",
    date: "14 Dec 2026",
    amount: 2200,
    type: "debit",
    status: "Pending",
  },
  {
    id: 4,
    name: "Freelance Payment",
    category: "Income",
    date: "12 Dec 2026",
    amount: 12000,
    type: "credit",
    status: "Completed",
  },
  {
    id: 5,
    name: "Mobile Recharge",
    category: "Bills",
    date: "10 Dec 2026",
    amount: 599,
    type: "debit",
    status: "Failed",
  },
];

function TransactionTable() {
  const containerClasses = "overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm";

  const headingClasses = "border-b border-slate-200 p-5 text-lg font-semibold text-slate-800";

  const tableClasses = "w-full min-w-[700px] text-left text-sm";

  const headerClasses = "bg-slate-50 text-xs uppercase tracking-wide text-slate-500";

  const getAmountClasses = (type: Transaction["type"]) => `font-semibold ${type === "credit" ? "text-green-600" : "text-red-600"}`;

  const getStatusClasses = (status: Transaction["status"]) => {
    const statusStyles = {
      Completed: "bg-green-100 text-green-700",
      Pending: "bg-yellow-100 text-yellow-700",
      Failed: "bg-red-100 text-red-700",
    };

    return `rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`;
  };

  return (
    <div className={containerClasses}>
      <h2 className={headingClasses}>Recent Transactions</h2>

      <div className="overflow-x-auto">
        <table className={tableClasses}>
          <thead className={headerClasses}>
            <tr>
              <th className="px-5 py-4">Transaction</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="transition-colors hover:bg-slate-50"
              >
                <td className="px-5 py-4 font-medium text-slate-800">
                  {transaction.name}
                </td>

                <td className="px-5 py-4 text-slate-500">
                  {transaction.category}
                </td>

                <td className="px-5 py-4 text-slate-500">
                  {transaction.date}
                </td>

                <td className={`px-5 py-4 ${getAmountClasses(transaction.type)}`}>
                  {transaction.type === "credit" ? "+" : "-"}
                  {transaction.amount.toLocaleString("en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 0,
                  })}
                </td>

                <td className="px-5 py-4">
                  <span className={getStatusClasses(transaction.status)}>
                    {transaction.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionTable;
