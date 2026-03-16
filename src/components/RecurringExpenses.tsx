import { useState } from "react";
import { CATEGORIES, Category, formatCurrency } from "@/lib/expenses";
import { RecurringExpense } from "@/hooks/useExpenses";
import { Plus, Repeat, Trash2 } from "lucide-react";

interface Props {
  recurring: RecurringExpense[];
  onAdd: (data: Omit<RecurringExpense, "id">) => void;
  onDelete: (id: string) => void;
}

export default function RecurringExpenses({ recurring, onAdd, onDelete }: Props) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Utilities");
  const [day, setDay] = useState("1");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !amount) return;
    onAdd({
      name: name.trim(),
      amount: parseFloat(amount),
      category,
      dayOfMonth: parseInt(day, 10),
    });
    setName("");
    setAmount("");
    setCategory("Utilities");
    setDay("1");
    setAdding(false);
  };

  return (
    <div className="bg-card rounded-xl finance-shadow p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Repeat className="h-4 w-4 text-primary" strokeWidth={1.5} />
          <h2 className="text-sm font-semibold tracking-tight">Recurring</h2>
        </div>
        <button
          onClick={() => setAdding(!adding)}
          className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>

      {adding && (
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="text"
            placeholder="Name (e.g., Rent)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-8 w-full rounded-lg border-0 bg-input px-2 text-xs"
            required
          />
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Amount"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="h-8 w-24 rounded-lg border-0 bg-input px-2 text-xs tabular-nums"
              required
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="h-8 rounded-lg border-0 bg-input px-2 text-xs flex-1"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Day"
              min="1"
              max="28"
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="h-8 w-14 rounded-lg border-0 bg-input px-2 text-xs tabular-nums"
              title="Day of month (1-28)"
            />
          </div>
          <button
            type="submit"
            className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
          >
            Add Recurring
          </button>
        </form>
      )}

      {recurring.length === 0 && !adding ? (
        <p className="text-xs text-muted-foreground">No recurring expenses. Click + to add one.</p>
      ) : (
        <div className="space-y-1">
          {recurring.map((r) => (
            <div key={r.id} className="group flex items-center justify-between py-1.5 text-sm">
              <div className="flex items-center gap-2 min-w-0">
                <span className="truncate font-medium text-xs">{r.name}</span>
                <span className="text-[10px] text-muted-foreground">Day {r.dayOfMonth}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs tabular-nums font-medium">{formatCurrency(r.amount)}</span>
                <button
                  onClick={() => onDelete(r.id)}
                  className="p-1 rounded-md opacity-0 group-hover:opacity-100 hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
                >
                  <Trash2 className="h-3 w-3" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
