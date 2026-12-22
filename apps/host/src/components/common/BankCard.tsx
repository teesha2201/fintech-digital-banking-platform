
import { useState, useEffect } from "react";
import type { BankCard as BankCardType } from "../../pages/Cards";
import Button from "./Button";

type BankCardProps = {
    card: BankCardType;
    onStatusChange: (
        cardId: number,
        status: BankCardType["status"]
    ) => void;
    onLimitChange: (cardId: number, newLimit: number) => void;
};

function BankCard({ card, onStatusChange, onLimitChange }: BankCardProps) {
    const [showBlockConfirmation, setShowBlockConfirmation] = useState(false);
    const [showLimitModal, setShowLimitModal] = useState(false);
    const [newLimit, setNewLimit] = useState(String(card.dailyLimit));
    const [limitError, setLimitError] = useState("");

    const handleSaveLimit = () => {
        const parsedLimit = Number(newLimit);

        if (!newLimit.trim() || !Number.isFinite(parsedLimit) || parsedLimit <= 0) {
            setLimitError("Please enter a valid limit greater than zero.");
            return;
        }

        onLimitChange(card.id, parsedLimit);
        setShowLimitModal(false);
        setLimitError("");
    };

    useEffect(() => {
        if (!showBlockConfirmation) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [showBlockConfirmation]);

    // Card styles
    const cardClasses = `
    relative overflow-hidden rounded-2xl
    bg-gradient-to-br from-slate-900 to-blue-950
    p-6 text-white shadow-lg
  `;

    const topRowClasses = "flex items-center justify-between";
    const typeClasses = "text-sm font-semibold tracking-wide";
    const networkClasses = "text-sm font-bold";
    const numberClasses = "my-8 text-xl tracking-widest";
    const detailsGridClasses = "grid grid-cols-2 gap-4";
    const labelClasses = "text-xs text-slate-300";
    const valueClasses = "mt-1 text-sm font-semibold";
    const statusClasses = "rounded-full bg-white/15 px-3 py-1 text-xs font-medium";
    const bottomRowClasses = "mt-5 flex flex-wrap items-center justify-between gap-3";
    const actionsClasses = "mt-4 flex flex-wrap gap-3";
    const modalOverlayClasses = ` fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4`;
    const modalClasses = `w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl`;
    const modalTitleClasses = "text-lg font-bold text-slate-800";
    const modalDescriptionClasses = "mt-2 text-sm text-slate-500";
    const confirmationActionsClasses = "mt-6 flex justify-end gap-3";
    const inputClasses = `mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100`;

    const errorClasses = "mt-2 text-sm text-red-600";
    const inputLabelClasses = "mt-4 block text-sm font-medium text-slate-700";

    return (
        <div className={cardClasses}>
            <div className={topRowClasses}>
                <span className={typeClasses}>
                    {card.cardType} Card
                </span>
                <span className={networkClasses}>{card.network}</span>
            </div>

            <p className={numberClasses}>{card.cardNumber}</p>

            <div className={detailsGridClasses}>
                <div>
                    <p className={labelClasses}>CARD HOLDER</p>
                    <p className={valueClasses}>{card.cardHolder}</p>
                </div>

                <div>
                    <p className={labelClasses}>EXPIRES</p>
                    <p className={valueClasses}>{card.expiryDate}</p>
                </div>
            </div>

            <div className={bottomRowClasses}>
                <span className={statusClasses}>{card.status}</span>

                <span className={valueClasses}>
                    Daily limit: ₹{card.dailyLimit.toLocaleString("en-IN")}
                </span>
            </div>

            <div className={actionsClasses}>
                {card.status !== "Blocked" && (
                    <>
                        <Button
                            variant="secondary"
                            onClick={() =>
                                onStatusChange(
                                    card.id,
                                    card.status === "Active" ? "Frozen" : "Active"
                                )
                            }
                        >
                            {card.status === "Active"
                                ? "Freeze Card"
                                : "Unfreeze Card"}
                        </Button>

                        <Button
                            variant="danger"
                            onClick={() => setShowBlockConfirmation(true)}
                        >
                            Block Card
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={() => {
                                setNewLimit(String(card.dailyLimit));
                                setLimitError("");
                                setShowLimitModal(true);
                            }}
                        >
                            Edit Limit
                        </Button>
                    </>
                )}
                
            </div>

            {showBlockConfirmation && (
                <div onClick={() => setShowBlockConfirmation(false)} className={modalOverlayClasses}>
                    <div
                        className={modalClasses}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="block-card-title"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <h3
                            id="block-card-title"
                            className={modalTitleClasses}
                        >
                            Block Bank Card?
                        </h3>

                        <p className={modalDescriptionClasses}>
                            Are you sure you want to block this card?
                            Once blocked, this card cannot be used for transactions.
                        </p>

                        <div className={confirmationActionsClasses}>
                            <Button
                                variant="secondary"
                                onClick={() => setShowBlockConfirmation(false)}
                            >
                                Cancel
                            </Button>

                            <Button
                                variant="danger"
                                onClick={() => {
                                    onStatusChange(card.id, "Blocked");
                                    setShowBlockConfirmation(false);
                                }}
                            >
                                Confirm Block
                            </Button>
                        </div>
                    </div>
                </div>
            )}
            {showLimitModal && (
                <div
                    className={modalOverlayClasses}
                    onClick={() => setShowLimitModal(false)}
                >
                    <div
                        className={modalClasses}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="edit-limit-title"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <h3 id="edit-limit-title" className={modalTitleClasses}>
                            Edit Daily Limit
                        </h3>

                        <label
                            htmlFor={`daily-limit-${card.id}`}
                            className="mt-4 block text-sm font-medium text-slate-700"
                        >
                            Daily transaction limit (₹)
                        </label>

                        <input
                            id={`daily-limit-${card.id}`}
                            type="number"
                            min="1"
                            value={newLimit}
                            onChange={(event) => {
                                setNewLimit(event.target.value);
                                setLimitError("");
                            }}
                            className={inputClasses}
                            placeholder="Enter new daily limit"
                        />

                        {limitError && (
                            <p className={errorClasses}>{limitError}</p>
                        )}

                        <div className={confirmationActionsClasses}>
                            <Button
                                variant="secondary"
                                onClick={() => setShowLimitModal(false)}
                            >
                                Cancel
                            </Button>

                            <Button variant="primary" onClick={handleSaveLimit}>
                                Save Limit
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default BankCard;
