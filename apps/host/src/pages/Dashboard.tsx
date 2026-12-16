import SummaryCard from "../components/common/SummaryCard";
import { dashboardIcons } from "../constants/icons";
import IncomeExpenseChart from "../components/common/IncomeExpenseChart";
import TransactionTable from "../components/common/TransactionTable";

function Dashboard() {
    const pageClasses = "space-y-6";
    const headingClasses = "text-2xl font-bold text-slate-800";
    const subtitleClasses = "mt-1 text-sm text-slate-500";

    return (
        <div className={pageClasses}>
            {/* Dashboard heading */}
            <div>
                <h1 className={headingClasses}>Dashboard Overview</h1>
                <p className={subtitleClasses}>
                    Welcome back! Here's your banking summary.
                </p>
            </div>

            {/* Summary cards will come here */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <SummaryCard
                    title="Total Balance"
                    amount="₹2,45,680"
                    change="+8.5% this month"
                    changeType="positive"
                    icon={dashboardIcons.TotalBalance}
                />

                <SummaryCard
                    title="Monthly Income"
                    amount="₹65,000"
                    change="+5.2% this month"
                    changeType="positive"
                    icon={dashboardIcons.MonthlyIncome}
                />

                <SummaryCard
                    title="Monthly Expenses"
                    amount="₹24,500"
                    change="-2.4% this month"
                    changeType="negative"
                    icon={dashboardIcons.MonthlyExpenses}

                />

                <SummaryCard
                    title="Active Accounts"
                    amount="03"
                    change="All accounts active"
                    changeType="positive"
                    icon={dashboardIcons.ActiveAccounts}
                />
            </div>

            {/* Income and expense section will come here */}
            <IncomeExpenseChart />
            {/* Recent transactions will come here */}
            <TransactionTable />
        </div>
    );
}

export default Dashboard;
