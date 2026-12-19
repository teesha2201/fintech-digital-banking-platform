import { useState, useEffect } from "react";

export type Payment = {
    id: number;
    transactionId: string;
    beneficiary: string;
    method: "UPI" | "NEFT" | "IMPS";
    date: string;
    amount: number;
    status: "Completed" | "Pending" | "Failed";
    description?: string;
};
type PaymentFormData = {
    beneficiary: string;
    method: Payment["method"];
    amount: string;
    description: string;
};
type PaymentTableProps = {
    payments: Payment[];
    onStatusChange: (
        paymentId: number,
        newStatus: Payment["status"]
    ) => void;
};

const getStatusClasses = (status: Payment["status"]) => {
    const statusStyles = {
        Completed: "bg-green-100 text-green-700",
        Pending: "bg-yellow-100 text-yellow-700",
        Failed: "bg-red-100 text-red-700",
    };

    return statusStyles[status];
};


function PaymentTable({ payments, onStatusChange }: PaymentTableProps) {
    const [sortBy, setSortBy] = useState("newest");

    const [searchTerm, setSearchTerm] = useState<string>("");
    const [selectedStatus, setSelectedStatus] = useState<Payment["status"] | "All">("All");
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState<string>("");

    const filteredPayments = payments.filter((payment) => {
        const matchesSearch = payment.transactionId.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
            payment.beneficiary.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
        const matchesStatus = selectedStatus === "All" || payment.status === selectedStatus;

        return matchesSearch && matchesStatus;
    })
    const sortedPayments = [...filteredPayments].sort((a, b) => {
        switch (sortBy) {
            case "amount-low":
                return a.amount - b.amount;

            case "amount-high":
                return b.amount - a.amount;

            case "oldest":
                return (
                    new Date(a.date).getTime() - new Date(b.date).getTime()
                );

            case "newest":
            default:
                return (
                    new Date(b.date).getTime() - new Date(a.date).getTime()
                );
        }
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Css classes for styling the table and its elements
    const tableContainerClasses = "overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm";
    const searchInputClasses = " w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-blue-500 sm:max-w-md"
    const tableClasses = "w-full min-w-[800px] text-left text-sm";
    const headerClasses = "border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500";
    //tracking-wide provides a bit more spacing between letters, making the header text more readable;
    const cellClasses = "px-5 py-4";
    const filterContainerClasses = `flex flex-col gap-3 sm:flex-row m:items-center sm:justify-between`;
    const statusSelectClasses = `w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 outline-none focus:border-blue-500 sm:w-48`;
    const emptyStateClasses = `px-5 py-10 text-center text-sm text-slate-500`;
    const resultCountClasses = ` text-sm font-medium text-slate-500`;
    const filterSelectClasses = ` rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500`;

    return (
        <div className={tableContainerClasses}>
            <div className="border-b border-slate-200 p-4">
                <div className={filterContainerClasses}>
                    <input
                        type="text"
                        placeholder="Search by transaction ID or beneficiary..."
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        className={searchInputClasses}
                    />

                    <select
                        value={selectedStatus}
                        onChange={(event) =>
                            setSelectedStatus(
                                event.target.value as Payment["status"] | "All"
                            )
                        }
                        className={statusSelectClasses}
                    >
                        <option value="All">All Status</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                        <option value="Failed">Failed</option>
                    </select>
                    <select
                        value={sortBy}
                        onChange={(event) => setSortBy(event.target.value)}
                        className={filterSelectClasses}
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="amount-low">Amount: Low to High</option>
                        <option value="amount-high">Amount: High to Low</option>
                    </select>
                    <p className={resultCountClasses}>
                        Showing {filteredPayments.length} of {payments.length} payments
                    </p>
                </div>
            </div>

            <table className={tableClasses}>
                <thead className={headerClasses}>
                    <tr>
                        <th className={cellClasses}>Transaction ID</th>
                        <th className={cellClasses}>Beneficiary</th>
                        <th className={cellClasses}>Payment Method</th>
                        <th className={cellClasses}>Date</th>
                        <th className={cellClasses}>Amount</th>
                        <th className={cellClasses}>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredPayments.length > 0 ? (sortedPayments.map((payment) => (
                        <tr
                            key={payment.id}
                            className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                        >
                            <td className={`${cellClasses} font-medium text-slate-800`}>
                                {payment.transactionId}
                            </td>

                            <td className={`${cellClasses} text-slate-600`}>
                                {payment.beneficiary}
                            </td>

                            <td className={`${cellClasses} text-slate-600`}>
                                {payment.method}
                            </td>

                            <td className={`${cellClasses} text-slate-600`}>
                                {payment.date}
                            </td>

                            <td className={`${cellClasses} font-semibold text-slate-800`}>
                                {payment.amount.toLocaleString("en-IN", {
                                    style: "currency",
                                    currency: "INR",
                                    maximumFractionDigits: 0,
                                })}
                            </td>

                            <td className={cellClasses}>
                                <select
                                    value={payment.status}
                                    onChange={(event) =>
                                        onStatusChange(
                                            payment.id,
                                            event.target.value as Payment["status"]
                                        )
                                    }
                                    className={`rounded-full px-3 py-1 text-xs font-semibold outline-none cursor-pointer ${getStatusClasses(payment.status)}`}
                                >
                                    <option value="Completed">Completed</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Failed">Failed</option>
                                </select>
                            </td>
                        </tr>
                    ))) : (
                        <tr>
                            <td colSpan={6} className={emptyStateClasses}>
                                No payments found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default PaymentTable;