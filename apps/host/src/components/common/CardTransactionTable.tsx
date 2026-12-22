
import type { CardTransaction } from "../../pages/Cards";

type CardTransactionTableProps = {
  transactions: CardTransaction[];
};

function CardTransactionTable({ transactions,}: CardTransactionTableProps) {

  const tableClasses =  "w-full min-w-[750px] text-left text-sm";
  const headerClasses = "border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500";
  const headerCellClasses = "px-5 py-4 font-semibold";
  const bodyCellClasses = "border-b border-slate-100 px-5 py-4 text-slate-700";

  const getStatusClasses = (status: CardTransaction["status"]) => {
    const statusStyles = {
      Completed: "bg-green-100 text-green-700",
      Pending: "bg-yellow-100 text-yellow-700",
      Failed: "bg-red-100 text-red-700",
    };

    return `rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`;
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className={tableClasses}>
        <thead className={headerClasses}>
          <tr>
            <th className={headerCellClasses}>Transaction ID</th>
            <th className={headerCellClasses}>Merchant</th>
            <th className={headerCellClasses}>Date</th>
            <th className={headerCellClasses}>Amount</th>
            <th className={headerCellClasses}>Status</th>
          </tr>
        </thead>

        <tbody>
          {transactions.length > 0 ? (
            transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td className={bodyCellClasses}>
                  {transaction.transactionId}
                </td>

                <td className={bodyCellClasses}>
                  {transaction.merchant}
                </td>

                <td className={bodyCellClasses}>
                  {new Date(
                    transaction.date
                  ).toLocaleDateString("en-IN")}
                </td>

                <td className={bodyCellClasses}>
                  ₹{transaction.amount.toLocaleString("en-IN")}
                </td>

                <td className={bodyCellClasses}>
                  <span className={getStatusClasses(transaction.status)}>
                    {transaction.status}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={5}
                className="px-5 py-8 text-center text-slate-500"
              >
                No transactions found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CardTransactionTable;
