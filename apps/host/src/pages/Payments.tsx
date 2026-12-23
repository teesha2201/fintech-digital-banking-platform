import { useState } from "react";
import { commonIcons } from "../constants/icons";
import PaymentSummaryCard from "../components/common/PaymentSummaryCard";
import { paymentIcons } from "../constants/icons";
import PaymentTable, { type Payment } from "../components/common/PaymentTable";
import PaymentModal, { type PaymentFormData } from "../components/common/PaymentModal";
import { exportToCSV } from "../utils/exportToCSV";

const { Plus } = commonIcons;


function Payments() {
  const [payments, setPayments] = useState<Payment[]>([
    {
      id: 1,
      transactionId: "TXN1001",
      beneficiary: "Rahul Sharma",
      method: "UPI",
      date: "18 Dec 2026",
      amount: 5000,
      status: "Completed",
    },
    {
      id: 2,
      transactionId: "TXN1002",
      beneficiary: "Priya Verma",
      method: "NEFT",
      date: "17 Dec 2026",
      amount: 12000,
      status: "Pending",
    },
    {
      id: 3,
      transactionId: "TXN1003",
      beneficiary: "Amit Patel",
      method: "IMPS",
      date: "16 Dec 2026",
      amount: 8500,
      status: "Failed",
    },
    {
      id: 4,
      transactionId: "TXN1004",
      beneficiary: "Sneha Joshi",
      method: "UPI",
      date: "15 Dec 2026",
      amount: 2500,
      status: "Completed",
    },
    {
      id: 5,
      transactionId: "TXN1005",
      beneficiary: "Vikram Singh",
      method: "NEFT",
      date: "14 Dec 2026",
      amount: 15000,
      status: "Completed",
    },
  ]);
  // 1. Calculate total amount AFTER useState
  const totalAmount = payments.reduce(
    (total, payment) => total + payment.amount,
    0
  );
  // 2. Create dynamic summary
  const paymentSummary = [
    {
      title: "Total Payments",
      value: `₹${totalAmount.toLocaleString("en-IN")}`,
      icon: paymentIcons.TotalPayments,
      iconColor: "bg-blue-600",
    },
    {
      title: "Successful",
      value: String(payments.filter((payment) => payment.status === "Completed").length),
      icon: paymentIcons.Successful,
      iconColor: "bg-green-600",
    },
    {
      title: "Pending",
      value: String(payments.filter((payment) => payment.status === "Pending").length),
      icon: paymentIcons.Pending,
      iconColor: "bg-yellow-500",
    },
    {
      title: "Failed",
      value: String(payments.filter((payment) => payment.status === "Failed").length),
      icon: paymentIcons.Failed,
      iconColor: "bg-red-600",
    },
  ];


  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleAddPayment = (formData: PaymentFormData) => {
    const newPayment: Payment = {
      id: Date.now(),
      transactionId: `TXN${Date.now()}`,
      beneficiary: formData.beneficiary.trim(),
      method: formData.method,
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      amount: Number(formData.amount),
      status: "Pending",
      description: formData.description.trim(),
    };

    setPayments((prev) => [newPayment, ...prev]);

    setIsModalOpen(false);
  };
  const handleStatusChange = (
    paymentId: number,
    newStatus: Payment["status"]
  ) => {
    setPayments((prev) =>
      prev.map((payment) =>
        payment.id === paymentId
          ? { ...payment, status: newStatus }
          : payment
      )
    );
  };
  const handleExportPayments = () => {
    const headers = [
      { key: "transactionId", label: "Transaction ID" },
      { key: "beneficiary", label: "Beneficiary" },
      { key: "method", label: "Payment Method" },
      { key: "date", label: "Date" },
      { key: "amount", label: "Amount" },
      { key: "status", label: "Status" },
      { key: "description", label: "Description" },
    ] as const;

    const exportData = payments.map((payment) => ({
      transactionId: payment.transactionId,
      beneficiary: payment.beneficiary,
      method: payment.method,
      date: payment.date,
      amount: payment.amount,
      status: payment.status,
      description: payment.description ?? "",
    }));

    exportToCSV(
      exportData,
      headers,
      "payment-history.csv"
    );
  };

  // css styles classes
  const pageClasses = "space-y-6";

  const headerClasses =
    "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between";

  const titleClasses = "text-2xl font-bold text-slate-800";

  const subtitleClasses = "mt-1 text-sm text-slate-500";

  const buttonClasses = "flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700";
  const exportButtonClasses = `flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2  text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50`;
  
  return (
    <div className={pageClasses}>
      {/* Page Header */}
      <div className={headerClasses}>
        <div>
          <h1 className={titleClasses}>Payments</h1>
          <p className={subtitleClasses}>
            Manage your transfers and track payment transactions.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleExportPayments}
            className={exportButtonClasses}
          >
            Export CSV
          </button>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className={buttonClasses}
          >
            <Plus size={18} />
            New Payment
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {paymentSummary.map((item) => (
          <PaymentSummaryCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
            iconColor={item.iconColor}
          />
        ))}
      </div>
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Payment History
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            View and track your recent transactions.
          </p>
        </div>

        <PaymentTable payments={payments} onStatusChange={handleStatusChange}
        />
      </div>
      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddPayment}
      />
    </div>
  );
}

export default Payments;