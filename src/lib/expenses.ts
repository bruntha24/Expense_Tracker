import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
export interface Expense {
  id: string;
  name: string;
  amount: number;
  category: Category;
  date: string; // ISO string
}

export type Category = "Food" | "Travel" | "Marketing" | "Utilities" | "Other";

export const CATEGORIES: Category[] = ["Food", "Travel", "Marketing", "Utilities", "Other"];

const STORAGE_KEY = "expense-tracker-data";

export function loadExpenses(): Expense[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : getDefaultExpenses();
  } catch {
    return getDefaultExpenses();
  }
}

export function saveExpenses(expenses: Expense[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function generateId(): string {
  return crypto.randomUUID();
}

function getDefaultExpenses(): Expense[] {
  return [
    { id: generateId(), name: "Starbucks Coffee", amount: 5.40, category: "Food", date: "2026-03-15" },
    { id: generateId(), name: "AWS Invoice", amount: 124.99, category: "Utilities", date: "2026-03-14" },
    { id: generateId(), name: "Rent", amount: 1800, category: "Utilities", date: "2026-03-01" },
    { id: generateId(), name: "Uber to Airport", amount: 42.50, category: "Travel", date: "2026-03-12" },
    { id: generateId(), name: "Team Lunch", amount: 86.20, category: "Food", date: "2026-03-10" },
    { id: generateId(), name: "Google Ads", amount: 250, category: "Marketing", date: "2026-03-08" },
    { id: generateId(), name: "Grocery Store", amount: 67.30, category: "Food", date: "2026-03-07" },
    { id: generateId(), name: "Office Supplies", amount: 34.99, category: "Other", date: "2026-03-05" },
    { id: generateId(), name: "Flight to NYC", amount: 320, category: "Travel", date: "2026-03-03" },
    { id: generateId(), name: "Electric Bill", amount: 89.00, category: "Utilities", date: "2026-03-02" },
  ];
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function getCategoryTotals(expenses: Expense[]): { name: string; value: number }[] {
  const totals: Record<string, number> = {};
  expenses.forEach((e) => {
    totals[e.name] = (totals[e.category] || 0) + e.amount;
  });
  // fix: use category
  const catTotals: Record<string, number> = {};
  expenses.forEach((e) => {
    catTotals[e.category] = (catTotals[e.category] || 0) + e.amount;
  });
  return Object.entries(catTotals).map(([name, value]) => ({ name, value }));
}

export function exportToCSV(expenses: Expense[]): void {
  const header = "Name,Amount,Category,Date\n";
  const rows = expenses
    .map((e) => `"${e.name}",${e.amount},"${e.category}","${e.date}"`)
    .join("\n");
  const blob = new Blob([header + rows], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "expenses.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export function exportToPDF(expenses: Expense[]): void {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("Expense Report", 14, 20);

  const tableRows = expenses.map((e) => [
    e.name,
    formatCurrency(e.amount),
    e.category,
    e.date,
  ]);

  autoTable(doc, {
    head: [["Name", "Amount", "Category", "Date"]],
    body: tableRows,
    startY: 30,
    theme: "grid",
  });

  doc.save("expenses-report.pdf");
}