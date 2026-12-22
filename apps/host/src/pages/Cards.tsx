import { useEffect, useState } from "react";
import { cardIcons } from "../constants/icons";
import CardSummaryCard from "../components/common/CardSummaryCard";
import BankCard from "../components/common/BankCard";
import CardTransactionTable from "../components/common/CardTransactionTable";

export type BankCard = {
  id: number;
  cardHolder: string;
  cardNumber: string;
  cardType: "Debit" | "Credit";
  network: "Visa" | "Mastercard" | "RuPay";
  expiryDate: string;
  status: "Active" | "Frozen" | "Blocked";
  dailyLimit: number;
};
export type CardTransaction = {
  id: number;
  cardId: number;
  transactionId: string;
  merchant: string;
  date: string;
  amount: number;
  status: "Completed" | "Pending" | "Failed";
};

const initialCards: BankCard[] = [
  {
    id: 1,
    cardHolder: "Teesha Gupta",
    cardNumber: "4582  XXXX  XXXX  1234",
    cardType: "Debit",
    network: "Visa",
    expiryDate: "12/28",
    status: "Active",
    dailyLimit: 50000,
  },
  {
    id: 2,
    cardHolder: "Teesha Gupta",
    cardNumber: "5264  XXXX  XXXX  5678",
    cardType: "Credit",
    network: "Mastercard",
    expiryDate: "08/29",
    status: "Frozen",
    dailyLimit: 100000,
  },
  {
    id: 3,
    cardHolder: "Teesha Gupta",
    cardNumber: "6521  XXXX  XXXX  9012",
    cardType: "Debit",
    network: "RuPay",
    expiryDate: "03/28",
    status: "Active",
    dailyLimit: 30000,
  },
];
const initialTransactions: CardTransaction[] = [
  {
    id: 1,
    cardId: 1,
    transactionId: "CARD-TXN-1001",
    merchant: "Amazon",
    date: "2026-12-18",
    amount: 2499,
    status: "Completed",
  },
  {
    id: 2,
    cardId: 1,
    transactionId: "CARD-TXN-1002",
    merchant: "Swiggy",
    date: "2026-12-19",
    amount: 650,
    status: "Completed",
  },
  {
    id: 3,
    cardId: 2,
    transactionId: "CARD-TXN-1003",
    merchant: "Flipkart",
    date: "2026-12-19",
    amount: 5499,
    status: "Pending",
  },
  {
    id: 4,
    cardId: 2,
    transactionId: "CARD-TXN-1004",
    merchant: "Myntra",
    date: "2026-12-20",
    amount: 3200,
    status: "Failed",
  },
  {
    id: 5,
    cardId: 3,
    transactionId: "CARD-TXN-1005",
    merchant: "Reliance Digital",
    date: "2026-12-20",
    amount: 8999,
    status: "Completed",
  },
  {
  id: 6,
  cardId: 1,
  transactionId: "CARD-TXN-1006",
  merchant: "BigBasket",
  date: "2026-12-20",
  amount: 1200,
  status: "Completed",
},
{
  id: 7,
  cardId: 2,
  transactionId: "CARD-TXN-1007",
  merchant: "BookMyShow",
  date: "2026-12-21",
  amount: 850,
  status: "Pending",
},
{
  id: 8,
  cardId: 3,
  transactionId: "CARD-TXN-1008",
  merchant: "Croma",
  date: "2026-12-21",
  amount: 4500,
  status: "Completed",
},
{
  id: 9,
  cardId: 1,
  transactionId: "CARD-TXN-1009",
  merchant: "Uber",
  date: "2026-12-21",
  amount: 420,
  status: "Failed",
},
{
  id: 10,
  cardId: 2,
  transactionId: "CARD-TXN-1010",
  merchant: "Ajio",
  date: "2026-12-22",
  amount: 1800,
  status: "Completed",
},
{
  id: 11,
  cardId: 3,
  transactionId: "CARD-TXN-1011",
  merchant: "Zomato",
  date: "2026-12-22",
  amount: 560,
  status: "Pending",
},
];

function Cards() {
  const [cards, setCards] = useState<BankCard[]>(initialCards);
  const [transactions] = useState<CardTransaction[]>(initialTransactions);
  const [selectedCardId, setSelectedCardId] = useState<number | "all">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<CardTransaction["status"] | "all">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const cardSummary = [
    {
      title: "Total Cards",
      value: cards.length,
      icon: cardIcons.TotalCards,
      iconColor: "bg-blue-600",
    },
    {
      title: "Active Cards",
      value: cards.filter((card) => card.status === "Active").length,
      icon: cardIcons.Active,
      iconColor: "bg-green-600",
    },
    {
      title: "Frozen Cards",
      value: cards.filter((card) => card.status === "Frozen").length,
      icon: cardIcons.Frozen,
      iconColor: "bg-yellow-500",
    },
    {
      title: "Blocked Cards",
      value: cards.filter((card) => card.status === "Blocked").length,
      icon: cardIcons.Blocked,
      iconColor: "bg-red-600",
    },
  ];

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesCard =
      selectedCardId === "all" ||
      transaction.cardId === selectedCardId;

    const searchValue = searchTerm.toLowerCase().trim();

    const matchesSearch =
      transaction.transactionId.toLowerCase().includes(searchValue) ||
      transaction.merchant.toLowerCase().includes(searchValue);

    const matchesStatus =
      selectedStatus === "all" ||
      transaction.status === selectedStatus;

    return matchesCard && matchesSearch && matchesStatus;
  });
  // pagination logic
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTransactions = filteredTransactions.slice(startIndex, endIndex);
  const handleStatusChange = (
    cardId: number,
    newStatus: BankCard["status"]
  ) => {
    setCards((prevCards) =>
      prevCards.map((card) =>
        card.id === cardId
          ? { ...card, status: newStatus }
          : card
      )
    );
  };
  const handleLimitChange = (
    cardId: number,
    newLimit: number
  ) => {
    setCards((prevCards) =>
      prevCards.map((card) =>
        card.id === cardId
          ? { ...card, dailyLimit: newLimit }
          : card
      )
    );
  };
  // pagination reset when filters change  
  // i.e. Imagine you're on page 3 and search for "Amazon". Only one transaction matches, but your page remains on page 3. The table would appear empty.
  useEffect(() => {
  setCurrentPage(1);
}, [selectedCardId, selectedStatus, searchTerm]);


  //  css Classes
  const pageClasses = "space-y-6";
  const pageHeaderClasses = "space-y-1";
  const pageTitleClasses = "text-2xl font-bold text-slate-800";
  const pageDescriptionClasses = "text-sm text-slate-500";
  const summaryGridClasses = ` grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4`;
  const cardsGridClasses = `grid grid-cols-1 gap-6 lg:grid-cols-2`;

  //  Transaction section classes
  const transactionSectionClasses = "space-y-4";
  const transactionHeaderClasses = "space-y-1";
  const transactionTitleClasses = "text-xl font-bold text-slate-800";
  const transactionDescriptionClasses = "text-sm text-slate-500";
  // filter classes
  const filtersGridClasses = `grid grid-cols-1 gap-4 md:grid-cols-3`;
  const filterContainerClasses = "w-full flex flex-wrap items-center gap-2";
  const filterLabelClasses = "text-sm font-medium text-slate-700";
  const filterSelectClasses = `w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 outline-none focus:border-blue-500`;
  // Search container classes
  const searchContainerClasses = "w-full flex flex-wrap items-center gap-2";
  const searchInputClasses = `
  w-full rounded-lg border border-slate-300
  bg-white px-4 py-2 text-sm text-slate-700
  outline-none focus:border-blue-500 focus:ring-2
  focus:ring-blue-100
`;
  const clearButtonClasses = "text-sm font-medium text-blue-600 hover:text-blue-800";

  // Pagination classes   
  const paginationClasses = "flex flex-wrap items-center justify-between gap-4";
  const paginationInfoClasses = "text-sm text-slate-500";
  const paginationButtonsClasses = "flex items-center gap-2";
  const paginationButtonClasses = `rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40`;

  return (
    <div className={pageClasses}>
      <div className={pageHeaderClasses}>
        <h1 className={pageTitleClasses}>
          Cards Management
        </h1>

        <p className={pageDescriptionClasses}>
          Manage your debit and credit cards.
        </p>
      </div>

      <div className={summaryGridClasses}>
        {cardSummary.map((item) => (
          <CardSummaryCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
            iconColor={item.iconColor}
          />
        ))}
      </div>
      <div className={cardsGridClasses}>
        {cards.map((card) => (
          <BankCard key={card.id} card={card} onStatusChange={handleStatusChange} onLimitChange={handleLimitChange} />
        ))}
      </div>
      {/* Transaction Section */}
      <div className={transactionSectionClasses}>
        {/* Transaction Header */}
        <div className={transactionHeaderClasses}>
          <h2 className={transactionTitleClasses}>
            Recent Card Transactions
          </h2>

          <p className={transactionDescriptionClasses}>
            View your recent debit and credit card transactions.
          </p>
        </div>
        {/* Transaction Filters */}
        <div className={filtersGridClasses}>
          {/* Card filter */}
          <div className={filterContainerClasses}>
            <label
              htmlFor="card-filter"
              className={filterLabelClasses}
            >
              Filter by card:
            </label>

            <select
              id="card-filter"
              value={selectedCardId}
              onChange={(event) => {
                const value = event.target.value;
                setSelectedCardId(
                  value === "all" ? "all" : Number(value)
                );
              }}
              className={filterSelectClasses}
            >
              <option value="all">All Cards</option>

              {cards.map((card) => (
                <option key={card.id} value={card.id}>
                  {card.cardType} - {card.cardNumber}
                </option>
              ))}
            </select>
          </div>
          <div className={searchContainerClasses}>
            <label
              htmlFor="transaction-search"
              className={filterLabelClasses}
            >
              Search Transactions
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by transaction ID or merchant..."
              className={searchInputClasses}
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className={clearButtonClasses}
              >
                Clear Search
              </button>
            )}
          </div>
          <div className={filterContainerClasses}>
            <label
              htmlFor="status-filter"
              className={filterLabelClasses}
            >
              Filter by Status
            </label>

            <select
              value={selectedStatus}
              onChange={(event) =>
                setSelectedStatus(
                  event.target.value as CardTransaction["status"] | "all"
                )
              }
              className={filterSelectClasses}
            >
              <option value="all">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>
        {/* Transaction Table */}
        <CardTransactionTable transactions={paginatedTransactions} />
        <div className = {paginationClasses}>
          <p className ={paginationInfoClasses}>
            Showing {startIndex +1} to {Math.min(endIndex, filteredTransactions.length)} of {filteredTransactions.length} transactions
          </p>
          <div className={paginationButtonsClasses}>
            <button type="button" className={paginationButtonClasses} onClick={()=>setCurrentPage((prev) => prev-1)} disabled={currentPage === 1}>
              Previous
            </button>
            <span className={paginationInfoClasses}>
              {currentPage} of {Math.max(1, totalPages)}
            </span>
            <button type="button" className={paginationButtonClasses} onClick={()=>setCurrentPage((prev) => prev+1)} disabled={currentPage === totalPages}>
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;