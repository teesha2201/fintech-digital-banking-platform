import {
  FiGrid,
  FiBriefcase,
  FiSend,
  FiCreditCard,
  FiBarChart2,
  FiMenu,
  FiX,
  FiLogOut,
  FiUser,
  FiSettings,
  FiBell,
  FiSearch,

  // Dashboard icons
  FiTrendingUp,
  FiTrendingDown,
  FiUsers,
  FiArrowDownLeft,
  FiArrowUpRight,
  FiHome,
  FiPlus,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiSlash,
  
} from "react-icons/fi";
import { TbCurrencyRupee } from "react-icons/tb";


// Sidebar related icons
export const sidebarIcons = {
  Dashboard: FiGrid,
  Accounts: FiBriefcase,
  Payments: FiSend,
  Cards: FiCreditCard,
  Reports: FiBarChart2,
};

// Header related icons
export const headerIcons = {
  Menu: FiMenu,
  Close: FiX,
  Logout: FiLogOut,
  User: FiUser,
  Settings: FiSettings,
  Notification: FiBell,
  Search: FiSearch,

};

// Common icons
export const commonIcons = {
  Home: FiHome,
  ArrowUpRight: FiArrowUpRight,
  ArrowDownLeft: FiArrowDownLeft,
  Close: FiX,
  Plus: FiPlus,
};
export const dashboardIcons = {
  TotalBalance: TbCurrencyRupee,
  MonthlyIncome: FiTrendingUp,
  MonthlyExpenses: FiTrendingDown,
  ActiveAccounts: FiUsers,
};
export const accountIcons = {
  TotalBalance: TbCurrencyRupee,
  Savings: FiCreditCard,
  Current: FiBriefcase,
};
export const paymentIcons = {
  TotalPayments: TbCurrencyRupee,
  Successful: FiCheckCircle,
  Pending: FiClock,
  Failed: FiXCircle,
};
export const cardIcons = {
  TotalCards: FiCreditCard,
  Active: FiCheckCircle,
  Frozen: FiClock,
  Blocked: FiSlash,
};