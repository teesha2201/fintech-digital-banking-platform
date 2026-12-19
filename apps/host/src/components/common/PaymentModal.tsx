import { useState } from "react";

type PaymentModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (formData: PaymentFormData) => void;

};
export type PaymentFormData = {
    beneficiary: string;
    method: "UPI" | "NEFT" | "IMPS";
    amount: string;
    description: string;
};
type PaymentFormErrors = {
    beneficiary?: string;
    method?: string;
    amount?: string;
    description?: string;
};

function PaymentModal({ isOpen, onClose, onSubmit }: PaymentModalProps) {

    const [formData, setFormData] = useState<PaymentFormData>({
        beneficiary: "",
        method: "UPI",
        amount: "",
        description: "",

    });
    const [formErrors, setFormErrors] = useState<PaymentFormErrors>({});

    if (!isOpen) return null;

    const handleInputChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        setFormErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };
    const validateForm = (): boolean => {
        const errors: PaymentFormErrors = {};

        if (!formData.beneficiary.trim()) {
            errors.beneficiary = "Beneficiary name is required";
        }

        if (!formData.method) {
            errors.method = "Payment method is required";
        }

        if (!formData.amount.trim()) {
            errors.amount = "Amount is required";
        } else if (
            !Number.isFinite(Number(formData.amount)) ||
            Number(formData.amount) <= 0
        ) {
            errors.amount = "Enter a valid amount greater than zero";
        }

        if (!formData.description.trim()) {
            errors.description = "Description is required";
        }

        setFormErrors(errors);

        return Object.keys(errors).length === 0;
    };
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        onSubmit(formData);
        setFormData({
            beneficiary: "",
            method: "UPI",
            amount: "",
            description: "",
        });

        setFormErrors({});
    };

    // Class names for styling the modal and its elements
    const overlayClasses = `
    fixed inset-0 z-50 flex items-center justify-center
    bg-black/50 p-4
  `;

    const modalClasses = `
    w-full max-w-lg rounded-xl
    bg-white p-6 shadow-xl
  `;

    const headerClasses = `
    mb-6 flex items-center justify-between
  `;

    const titleClasses = "text-xl font-bold text-slate-800";

    const closeButtonClasses = `
    rounded-lg px-3 py-2 text-sm font-medium
    text-slate-600 hover:bg-slate-100
  `;
    const formClasses = "space-y-4";

    const labelClasses = "mb-1 block text-sm font-medium text-slate-700";

    const inputClasses = `
  w-full rounded-lg border border-slate-300
  px-3 py-2 text-sm outline-none
  focus:border-blue-500 focus:ring-2 focus:ring-blue-100
    `;

    const submitButtonClasses = `
  rounded-lg bg-blue-600 px-4 py-2
  text-sm font-medium text-white
  hover:bg-blue-700
    `;
    const errorClasses = "mt-1 text-sm text-red-600";

    return (
        <div className={overlayClasses}>
            <div className={modalClasses}>
                <div className={headerClasses}>
                    <h2 className={titleClasses}>Create New Payment</h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className={closeButtonClasses}
                    >
                        Close
                    </button>
                </div>

                <form onSubmit={handleSubmit} className={formClasses}>
                    <div>
                        <label className={labelClasses}>Beneficiary Name</label>
                        <input
                            type="text"
                            name="beneficiary"
                            value={formData.beneficiary}
                            onChange={handleInputChange}
                            placeholder="Enter beneficiary name"
                            className={inputClasses}
                        />
                        {formErrors.beneficiary && (
                            <p className={errorClasses}>
                                {formErrors.beneficiary}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className={labelClasses}>Payment Method</label>
                        <select
                            name="method"
                            value={formData.method}
                            onChange={handleInputChange}
                            className={inputClasses}
                        >
                            <option value="UPI">UPI</option>
                            <option value="NEFT">NEFT</option>
                            <option value="IMPS">IMPS</option>
                        </select>
                        {formErrors.method && (
                            <p className={errorClasses}>
                                {formErrors.method}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className={labelClasses}>Amount (₹)</label>
                        <input
                            type="number"
                            name="amount"
                            value={formData.amount}
                            onChange={handleInputChange}
                            placeholder="Enter amount"
                            min="1"
                            className={inputClasses}
                        />
                        {formErrors.amount && (
                            <p className={errorClasses}>
                                {formErrors.amount}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className={labelClasses}>Transaction Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            placeholder="Enter payment description"
                            rows={3}
                            className={inputClasses}
                        />
                        {formErrors.description && (
                            <p className={errorClasses}>
                                {formErrors.description}
                            </p>
                        )}
                    </div>

                    <button type="submit" className={submitButtonClasses}>
                        Submit Payment
                    </button>
                </form>
            </div>
        </div>
    );
}

export default PaymentModal;