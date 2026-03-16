import { useState, useCallback, useEffect } from "react";
import { Expense, Category, loadExpenses, saveExpenses, generateId, CATEGORIES } from "@/lib/expenses";

export interface BudgetLimits {
  [key: string]: number;
}

const BUDGET_KEY = "expense-tracker-budgets";

function loadBudgets(): BudgetLimits {
  try {
    const data = localStorage.getItem(BUDGET_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveBudgets(budgets: BudgetLimits) {
  localStorage.setItem(BUDGET_KEY, JSON.stringify(budgets));
}

const RECURRING_KEY = "expense-tracker-recurring";

export interface RecurringExpense {
  id: string;
  name: string;
  amount: number;
  category: Category;
  dayOfMonth: number; // 1-28
}

function loadRecurring(): RecurringExpense[] {
  try {
    const data = localStorage.getItem(RECURRING_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveRecurring(items: RecurringExpense[]) {
  localStorage.setItem(RECURRING_KEY, JSON.stringify(items));
}

const RECURRING_LOG_KEY = "expense-tracker-recurring-log";

function getRecurringLog(): string[] {
  try {
    const data = localStorage.getItem(RECURRING_LOG_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveRecurringLog(log: string[]) {
  localStorage.setItem(RECURRING_LOG_KEY, JSON.stringify(log));
}

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>(() => loadExpenses());
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<Category | "All">("All");
  const [budgets, setBudgets] = useState<BudgetLimits>(() => loadBudgets());
  const [recurring, setRecurring] = useState<RecurringExpense[]>(() => loadRecurring());

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  useEffect(() => {
    saveBudgets(budgets);
  }, [budgets]);

  useEffect(() => {
    saveRecurring(recurring);
  }, [recurring]);

  // Auto-generate recurring expenses for current month
  useEffect(() => {
    if (recurring.length === 0) return;
    const now = new Date();
    const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const log = getRecurringLog();
    const newExpenses: Expense[] = [];
    const newLogEntries: string[] = [];

    recurring.forEach((r) => {
      const logId = `${r.id}-${monthKey}`;
      if (log.includes(logId)) return;
      const day = Math.min(r.dayOfMonth, 28);
      const date = `${monthKey}-${String(day).padStart(2, "0")}`;
      newExpenses.push({
        id: generateId(),
        name: r.name,
        amount: r.amount,
        category: r.category,
        date,
      });
      newLogEntries.push(logId);
    });

    if (newExpenses.length > 0) {
      setExpenses((prev) => [...newExpenses, ...prev]);
      saveRecurringLog([...log, ...newLogEntries]);
    }
  }, [recurring]);

  const addExpense = useCallback((data: Omit<Expense, "id">) => {
    setExpenses((prev) => [{ ...data, id: generateId() }, ...prev]);
  }, []);

  const updateExpense = useCallback((id: string, data: Partial<Omit<Expense, "id">>) => {
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)));
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const setBudget = useCallback((category: Category, limit: number) => {
    setBudgets((prev) => ({ ...prev, [category]: limit }));
  }, []);

  const removeBudget = useCallback((category: Category) => {
    setBudgets((prev) => {
      const next = { ...prev };
      delete next[category];
      return next;
    });
  }, []);

  const addRecurring = useCallback((data: Omit<RecurringExpense, "id">) => {
    setRecurring((prev) => [{ ...data, id: generateId() }, ...prev]);
  }, []);

  const deleteRecurring = useCallback((id: string) => {
    setRecurring((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const getCategorySpending = useCallback((): Record<string, number> => {
    const now = new Date();
    const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const spending: Record<string, number> = {};
    CATEGORIES.forEach((c) => (spending[c] = 0));
    expenses.forEach((e) => {
      if (e.date.startsWith(monthKey)) {
        spending[e.category] = (spending[e.category] || 0) + e.amount;
      }
    });
    return spending;
  }, [expenses]);

  const getDailySpending = useCallback((): { day: string; amount: number }[] => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthKey = `${year}-${String(month + 1).padStart(2, "0")}`;

    const daily: Record<string, number> = {};
    for (let d = 1; d <= daysInMonth; d++) {
      daily[String(d)] = 0;
    }
    expenses.forEach((e) => {
      if (e.date.startsWith(monthKey)) {
        const day = String(parseInt(e.date.split("-")[2], 10));
        daily[day] = (daily[day] || 0) + e.amount;
      }
    });
    return Object.entries(daily).map(([day, amount]) => ({ day, amount }));
  }, [expenses]);

  const filtered = expenses.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "All" || e.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const totalFiltered = filtered.reduce((s, e) => s + e.amount, 0);
  const totalAll = expenses.reduce((s, e) => s + e.amount, 0);

  return {
    expenses,
    filtered,
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    addExpense,
    updateExpense,
    deleteExpense,
    totalFiltered,
    totalAll,
    count: expenses.length,
    budgets,
    setBudget,
    removeBudget,
    getCategorySpending,
    getDailySpending,
    recurring,
    addRecurring,
    deleteRecurring,
  };
}
