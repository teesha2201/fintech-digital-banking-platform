import { useState } from "react";

import AccountSummaryCard from "../components/common/AccountSummaryCard";
import { accountIcons, commonIcons } from "../constants/icons";
import BankAccountCard from "../components/common/BankAccountCard";

const { Plus } = commonIcons;

const accountFormFields = [
  {
    name: "bankName",
    label: "Bank Name",
    type: "text",
    placeholder: "Enter bank name",
  },
  {
    name: "accountNumber",
    label: "Account Number",
    type: "text",
    placeholder: "Enter account number",
  },
  {
    name: "balance",
    label: "Initial Balance",
    type: "number",
    placeholder: "Enter balance",
  },
];
type AccountFormData = {
  bankName: string;
  accountNumber: string;
  balance: string;
  accountType: "Savings" | "Current";
};
type AccountFormErrors = {
  bankName?: string;
  accountNumber?: string;
  balance?: string;
};

type BankAccount = {
  id: number;
  bankName: string;
  accountType: "Savings" | "Current";
  accountNumber: string;
  balance: string;
  status: "Active" | "Inactive";
};


function Accounts() {
  const [isAddAccountOpen, setIsAddAccountOpen] = useState(false);
  const [formData, setFormData] = useState<AccountFormData>({
    bankName: "",
    accountNumber: "",
    balance: "",
    accountType: "Savings"
  })
  const [formErrors, setFormErrors] = useState<AccountFormErrors>({
    bankName: "", // all these are optional, but we can initialize them as empty strings for easier handling
    accountNumber: "",
    balance: "",
  })
  const [accounts, setAccounts] = useState<BankAccount[]>([
    {
      id: 1,
      bankName: "HDFC Bank",
      accountType: "Savings",
      accountNumber: "XXXX XXXX 4521",
      balance: "₹2,50,000",
      status: "Active",
    },
    {
      id: 2,
      bankName: "ICICI Bank",
      accountType: "Savings",
      accountNumber: "XXXX XXXX 7832",
      balance: "₹75,000",
      status: "Active",
    },
    {
      id: 3,
      bankName: "State Bank of India",
      accountType: "Current",
      accountNumber: "XXXX XXXX 1290",
      balance: "₹25,000",
      status: "Inactive",
    },
  ]);
  const [editingAccountId, setEditingAccountId] = useState<number | null>(null); //number meaning the id of the account being edited, null if no account is being edited or add mode is active

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    // 1. Required fields
    const errors: AccountFormErrors = {};

    // Bank name validation
    if (!formData.bankName.trim()) {
      errors.bankName = "Bank name is required.";
    }

    // Account number validation
    if (editingAccountId === null && !formData.accountNumber.trim()) {
      errors.accountNumber = "Account number is required.";
    } else if (formData.accountNumber.trim() && !/^\d{10}$/.test(formData.accountNumber.trim())) {
      errors.accountNumber = "Account number must contain exactly 10 digits.";
    }

    // Balance validation
    if (!formData.balance.trim()) {
      errors.balance = "Initial balance is required.";
    } else if (
      !Number.isFinite(Number(formData.balance)) ||
      Number(formData.balance) < 0
    ) {
      errors.balance = "Please enter a valid non-negative balance.";
    }

    setFormErrors(errors);
    // Return true if there are no errors, otherwise false
    return Object.keys(errors).length === 0;
  };


  const handleAddAccount = () => {
    if (!validateForm()) return;
    const accountData = {
      bankName: formData.bankName.trim(),
      accountType: formData.accountType,
      accountNumber: formData.accountNumber.trim() ? maskAccountNumber(formData.accountNumber.trim())
        : accounts.find((account) => account.id === editingAccountId)?.accountNumber ?? "",
      balance: Number(formData.balance).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }),
      status: "Active" as const,
    };

    if (editingAccountId !== null) {
      // Update existing account
      setAccounts((prev) =>
        prev.map((account) =>
          account.id === editingAccountId
            ? { ...account, ...accountData }
            : account
        )
      );
    } else {
      // Add new account
      setAccounts((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...accountData,
        },
      ]);
    }

    setFormData({
      bankName: "",
      accountNumber: "",
      balance: "",
      accountType: "Savings",
    });
    setFormErrors({});
    setEditingAccountId(null);
    setIsAddAccountOpen(false);
  };
  const handleDeleteAccount = (id: number) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this account?"
    );

    if (!isConfirmed) return;
    // filter() creates a new array excluding the selected account.
    setAccounts((prev) =>
      prev.filter((account) => account.id !== id)
    );
  };
  const handleEditAccount = (id: number) => {
    const accountToEdit = accounts.find((account) => (account.id === id));
    if (!accountToEdit) return;
    setEditingAccountId(id);
    setFormData({
      bankName: accountToEdit.bankName,
      accountNumber: "",
      balance: accountToEdit.balance.replace(/[^\d.-]/g, ""),
      accountType: accountToEdit.accountType,
    })
    setFormErrors({});
    setIsAddAccountOpen(true);
  };

  const pageClasses = "space-y-6";

  const headingClasses ="text-2xl font-bold text-slate-800";

  const subtitleClasses ="mt-1 text-sm text-slate-500";

  const buttonClasses =`flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700`;

  const modalHeadingClasses = "text-xl font-bold text-slate-800";

  const modalClasses =
    "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4";

  const formClasses =
    "w-full max-w-md rounded-xl bg-white p-6 shadow-xl";


  const fieldWrapperClasses = "space-y-1";

  const labelClasses =
    "block text-sm font-medium text-slate-700";

  const inputClasses = `w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-500`;

  const footerClasses = `mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end`;

  const cancelButtonClasses = "rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200";

  const saveButtonClasses = "rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700";
  const errorClasses = " mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600";

  // replace() removes ₹ and commas before converting the balance into a number.
  const totalBalance = accounts.reduce(
    (total, account) =>
      total + Number(account.balance.replace(/[^\d.-]/g, "")),
    0
  );

  const savingsCount = accounts.filter(
    (account) => account.accountType === "Savings"
  ).length;

  const currentCount = accounts.filter(
    (account) => account.accountType === "Current"
  ).length;

  const formattedTotalBalance = totalBalance.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
  const maskAccountNumber = (accountNumber: string) => {
    const lastFourDigits = accountNumber.slice(-4);
    return `XXXX XXXX ${lastFourDigits}`;
  };

  return (
    <div className={pageClasses}>

      {isAddAccountOpen && (
        <div className={modalClasses}>
          <div className={formClasses}>
            <div className="mb-5 flex items-center justify-between">
              <h2 className={modalHeadingClasses}> {editingAccountId !== null ? "Edit Account" : "Add New Account"}</h2>

              <button
                type="button"
                onClick={() => setIsAddAccountOpen(false)}
                className="text-xl text-slate-500 hover:text-slate-800"
              >
                {commonIcons.Close({ size: 20 })}
              </button>
            </div>

            <div className="space-y-4">

              {accountFormFields.map((field) => (
                <div key={field.name} className={fieldWrapperClasses}>
                  <label className={labelClasses} htmlFor={field.name}>
                    {field.label}
                  </label>

                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formData[field.name as keyof AccountFormData]}
                    onChange={handleInputChange}
                    className={inputClasses}
                  />
                  {formErrors[field.name as keyof AccountFormErrors] && (
                    <p className="mt-1 text-sm text-red-600">
                      {formErrors[field.name as keyof AccountFormErrors]}
                    </p>
                  )}
                </div>
              ))}

              <div className={fieldWrapperClasses}>
                <label className={labelClasses} htmlFor="accountType">
                  Account Type
                </label>

                <select
                  id="accountType"
                  name="accountType"
                  value={formData.accountType}
                  onChange={handleInputChange}
                  className={inputClasses}
                >
                  <option value="Savings">Savings</option>
                  <option value="Current">Current</option>
                </select>
              </div>
            </div>

            <div className={footerClasses}>
              <button
                type="button"
                onClick={() => setIsAddAccountOpen(false)}
                className={cancelButtonClasses}
              >
                Cancel
              </button>

              <button type="button"
                // onClick={validateForm}
                onClick={handleAddAccount}
                className={saveButtonClasses}>
                {editingAccountId !== null ? "Update Account" : "Save Account"}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className={headingClasses}>Accounts Overview</h1>
          <p className={subtitleClasses}>
            Manage and monitor your bank accounts.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingAccountId(null);
            setFormData({
              bankName: "",
              accountNumber: "",
              balance: "",
              accountType: "Savings",
            });
            setFormErrors({});
            setIsAddAccountOpen(true);
          }}
          className={buttonClasses}
        >
           <Plus size={18} /> 
           <span>Add Account</span>
        </button>
      </div>

      {/* Account summary cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <AccountSummaryCard
          title="Total Balance"
          value={formattedTotalBalance}
          icon={accountIcons.TotalBalance}
        />

        <AccountSummaryCard
          title="Savings Accounts"
          value={String(savingsCount).padStart(2, "0")}
          icon={accountIcons.Savings}
        />

        <AccountSummaryCard
          title="Current Accounts"
          value={String(currentCount).padStart(2, "0")}
          icon={accountIcons.Current}
        />
      </div>

      {/* Bank account cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800">
          My Bank Accounts
        </h2>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {accounts.map((account) => (
            <BankAccountCard
              key={account.id}
              id={account.id}
              bankName={account.bankName}
              accountType={account.accountType}
              accountNumber={account.accountNumber}
              balance={account.balance}
              status={account.status}
              onEdit={handleEditAccount}
              onDelete={handleDeleteAccount}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Accounts;
