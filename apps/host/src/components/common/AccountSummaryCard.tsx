import type {IconType} from "react-icons";

type AccountSummaryCardProps = {
    title: string;
    value: string;
    // change: string;
    // changeType: "positive" | "negative";
    icon: IconType;
}

// change, changeType,
const AccountSummaryCard = ({title, value, icon: Icon}:AccountSummaryCardProps) =>{
    const cardClasses = `
    flex items-center gap-4
    rounded-xl border border-slate-200
    bg-white p-5 shadow-sm
  `;

  const iconClasses = `
    flex h-12 w-12 shrink-0
    items-center justify-center
    rounded-xl bg-blue-600 text-white
  `;

  const titleClasses = "text-sm font-medium text-slate-500";
  const valueClasses = "mt-2 text-2xl font-bold text-slate-800";

  return (
    <div className={cardClasses}>
      <div className={iconClasses}>
        <Icon size={23} />
      </div>

      <div>
        <p className={titleClasses}>{title}</p>
        <h2 className={valueClasses}>{value}</h2>
      </div>
    </div>
  );
}

export default AccountSummaryCard;
