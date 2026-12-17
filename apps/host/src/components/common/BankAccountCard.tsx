
type BankAccountCardProps = {
    id: number;
    bankName: string;
    accountType: "Savings" | "Current";
    accountNumber: string;
    balance: string;
    status: "Active" | "Inactive";
    onEdit: (id: number) => void;
    onDelete: (id: number) => void;
};

function BankAccountCard({
    id,
    bankName,
    accountType,
    accountNumber,
    balance,
    status,
    onEdit,
    onDelete
    
}: BankAccountCardProps) {
    const cardClasses = `
    rounded-xl border border-slate-200
    bg-white p-5 shadow-sm
  `;

    const bankNameClasses = "text-lg font-semibold text-slate-800";
    const accountTypeClasses = "text-sm text-slate-500";
    const labelClasses = "text-xs font-medium uppercase text-slate-400";
    const valueClasses = "mt-1 font-semibold text-slate-800";

    const statusClasses = `
    rounded-full px-3 py-1 text-xs font-medium
    ${status === "Active"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }
  `;
  const buttonEditAccountClass = `
    rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-100
  `;
  const buttonDeleteAccountClass = `rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-100  `;

    return (
        <div className={cardClasses}>
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h3 className={bankNameClasses}>{bankName}</h3>
                    <p className={accountTypeClasses}>{accountType} Account</p>
                </div>

                <span className={statusClasses}>{status}</span>
            </div>

            <div className="mt-6">
                <p className={labelClasses}>Account Number</p>
                <p className={valueClasses}>{accountNumber}</p>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
                <p className={labelClasses}>Available Balance</p>
                <p className="mt-1 text-2xl font-bold text-blue-700">
                    {balance}
                </p>
            </div>
            <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                    type="button"
                    onClick={() => onEdit(id)}
                    className={buttonEditAccountClass}
                >
                    Edit Account
                </button>
                <button
                    type="button"
                    onClick={() => onDelete(id)}
                    className={buttonDeleteAccountClass}
                >
                    Delete Account
                </button>
            </div>
        </div>
    );
}

export default BankAccountCard;
