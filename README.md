# Expense Tracker

A modern **Expense Tracker** web application built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. It allows users to track daily expenses, categorize them, and view insights including totals, averages, and charts.

---

## Features

- Add, edit, and delete expenses
- Categorize expenses (Food, Travel, Utilities, etc.)
- View insights: highest, lowest, average, top category, last expense
- Real-time charts for daily spending and category totals
- Currency conversion with live exchange rates
- Responsive design for mobile and desktop
- Dark/light theme toggle
- Smooth animations with Framer Motion
- Form validation with React Hook Form
- Toast notifications using Radix UI & Sonner

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **State Management & Hooks:** Custom hooks for expenses, theme, and currency
- **UI Components:** Radix UI (@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@radix-ui/react-select), Lucide Icons
- **Charts:** Recharts
- **Forms:** React Hook Form, Zod for validation
- **Animations:** Framer Motion
- **Utilities:** date-fns, class-variance-authority, clsx
- **Testing:** Vitest, Playwright

---
Expense_Tracker/
├─ public/
│ └─ expense_tracker.jpg
├─ src/
│ ├─ components/
│ │ ├─ ui/ # UI components (toast, tooltip, select, charts, forms)
│ │ ├─ ExpenseForm.tsx
│ │ ├─ ExpenseList.tsx
│ │ └─ ExpenseInsights.tsx
│ ├─ hooks/ # Custom hooks (useExpenses, useTheme, useCurrencyRate, useMobile)
│ ├─ lib/ # Utility functions & constants
│ ├─ pages/ # Page components (Index, NotFound)
│ ├─ App.tsx
│ └─ main.tsx
├─ vite.config.ts
├─ tailwind.config.ts
├─ package.json
└─ README.md




## Installation

1. Clone the repository:


git clone https://github.com/bruntha24/Expense_Tracker.git
cd Expense_Tracker

Install dependencies:

npm install

Start the development server:

npm run dev

The app will run at http://localhost:5000 (or your configured port).

Usage

Open the app in your browser.

Add a new expense with a name, amount, and category.

View the insights for totals, highest/lowest expenses, average, and category breakdown.

Use the currency dropdown to preview expenses in a different currency.

Toggle between light and dark mode using the theme switcher.

Responsive layout works on mobile and desktop devices.

Scripts
npm run dev        # Start development server

## Project Structure
