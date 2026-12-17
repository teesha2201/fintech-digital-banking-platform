# FinTech – Digital Banking Platform

A scalable, modular digital banking platform built using **React.js, TypeScript, Webpack 5, and Module Federation**.

The project follows a microfrontend architecture to create independently manageable banking modules with reusable components and shared functionality.

## Project Overview

The platform simulates a modern digital banking experience where users can manage bank accounts, track transactions, make payments, and view financial reports.

## Architecture

The application follows a microfrontend architecture with a central Host Application.

- **Host Application** – Main layout, navigation, and routing.
- **Accounts Microfrontend** – Bank account management.
- **Payments Microfrontend** – Payment and transfer management.
- **Cards Microfrontend** – Debit and credit card management.
- **Reports Microfrontend** – Financial reports and analytics.
- **Shared UI Library** – Reusable UI components.
- **Shared TypeScript Types** – Common interfaces and types.

## Tech Stack

### Frontend
- React.js
- TypeScript
- Webpack 5
- Module Federation
- React Router
- Redux Toolkit
- Tailwind CSS

### Backend (Planned)
- Node.js
- Express.js
- MongoDB
- JWT Authentication

### Tools
- Git and GitHub
- npm Workspaces
- Jest and React Testing Library (planned)

## Implemented Features

### 1. Host Application
- Responsive banking dashboard layout.
- Sidebar navigation and header.
- React Router-based navigation.
- Reusable Button component.
- Centralized icon management.
- Responsive desktop and mobile layouts.

### 2. Dashboard
- Total balance summary.
- Monthly income and expenses.
- Income vs Expenses chart.
- Recent transactions table.
- Transaction status indicators.

### 3. Accounts Management
- Add new bank accounts.
- View account details.
- Edit existing accounts.
- Delete accounts with confirmation.
- Field-level form validation.
- Account number masking.
- Dynamic total balance calculation.
- Savings and Current account summaries.
- Reusable account summary and bank account cards.

## Project Structure

```text
fintech-digital-banking-platform/
│
├── apps/
│   ├── host/
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── constants/
│   │   │   ├── pages/
│   │   │   ├── App.tsx
│   │   │   └── index.tsx
│   │   ├── package.json
│   │   └── webpack.config.js
│   │
│   ├── accounts-mf/
│   ├── payments-mf/
│   ├── cards-mf/
│   └── reports-mf/
│
├── packages/
│   ├── shared-ui/
│   └── shared-types/
│
├── docs/
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/teesha2201/fintech-digital-banking-platform.git
```

Navigate to the project:

```bash
cd fintech-digital-banking-platform
```

Install dependencies:

```bash
npm install
```

### Run the Host Application

```bash
cd apps/host
npm start
```

Open:

```text
http://localhost:3000
```

### Run Quality Checks

From the `apps/host` directory:

```bash
npm run typecheck
npm run build
```

## Development Roadmap

- [x] Project initialization and GitHub setup
- [x] Host application setup
- [x] Responsive dashboard UI
- [x] Dashboard summary and transaction components
- [x] Accounts CRUD functionality
- [ ] Webpack Module Federation integration
- [ ] Payments module
- [ ] Cards module
- [ ] Reports module
- [ ] Shared UI and TypeScript packages
- [ ] Node.js and Express backend
- [ ] MongoDB integration
- [ ] JWT authentication
- [ ] Testing and optimization
- [ ] Deployment

## Important Note

This is a learning and portfolio project. Account balances and transactions currently use frontend demo data. No real banking operations or financial transactions are performed.

## Author

**Teesha Gupta**

Frontend Developer | React.js | Next.js | TypeScript

GitHub: [teesha2201](https://github.com/teesha2201)