import type { IconType } from "react-icons";

type SummaryCardProps = {
    title: string;
    amount: string;
    change: string;
    changeType: "positive" | "negative";
    icon: IconType;
};

function SummaryCard({
    title,
    amount,
    change,
    changeType,
    icon: Icon,
}: SummaryCardProps) {
    const cardClasses = `flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm`;
    const iconClasses =
        "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white";
    const titleClasses = "text-sm font-medium text-slate-500";
    const amountClasses = "mt-3 text-2xl font-bold text-slate-800";

    const changeClasses = `
    mt-2 text-sm font-medium
    ${changeType === "positive"
            ? "text-green-600"
            : "text-red-600"
        }
  `;

    return (
        <div className={cardClasses}>
            <div className={iconClasses}>
                <Icon size={23} />
            </div>
            <div>
                <p className={titleClasses}>{title}</p>
                <h2 className={amountClasses}>{amount}</h2>
                <p className={changeClasses}>{change}</p>

            </div>

        </div>
    );
}

export default SummaryCard;
