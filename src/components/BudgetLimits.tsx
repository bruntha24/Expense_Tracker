import { useState } from "react";
import { CATEGORIES, Category, formatCurrency } from "@/lib/expenses";
import { BudgetLimits } from "@/hooks/useExpenses";
import { Settings, X } from "lucide-react";

interface Props {
  budgets: BudgetLimits;
  spending: Record<string, number>;
  onSetBudget: (category: Category, limit: number) => void;
  onRemoveBudget: (category: Category) => void;
}

export default function BudgetLimitsCard({ budgets, spending, onSetBudget, onRemoveBudget }: Props) {
  const [editing, setEditing] = useState(false);
  const [editCat, setEditCat] = useState<Category>("Food");
  const [editAmount, setEditAmount] = useState("");

  const activeBudgets = CATEGORIES.filter((c) => budgets[c] != null);

  return (
    <div className="bg-card rounded-xl finance-shadow p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-tight">Budget Limits</h2>
        <button
          onClick={() => setEditing(!editing)}
          className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
        >
          <Settings className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>

      {editing && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (editAmount) {
              onSetBudget(editCat, parseFloat(editAmount));
              setEditAmount("");
              setEditing(false);
            }
          }}
          className="flex gap-2"
        >
          <select
            value={editCat}
            onChange={(e) => setEditCat(e.target.value as Category)}
            className="h-8 rounded-lg border-0 bg-input px-2 text-xs flex-1"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Limit"
            step="0.01"
            min="0"
            value={editAmount}
            onChange={(e) => setEditAmount(e.target.value)}
            className="h-8 w-24 rounded-lg border-0 bg-input px-2 text-xs tabular-nums"
            required
          />
          <button
            type="submit"
            className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
          >
            Set
          </button>
        </form>
      )}

      {activeBudgets.length === 0 ? (
        <p className="text-xs text-muted-foreground">No budgets set. Click the gear icon to add one.</p>
      ) : (
        <div className="space-y-3">
          {activeBudgets.map((cat) => {
            const limit = budgets[cat]!;
            const spent = spending[cat] || 0;
            const pct = Math.min((spent / limit) * 100, 100);
            const over = spent > limit;

            return (
              <div key={cat} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium">{cat}</span>
                  <div className="flex items-center gap-2">
                    <span className={`tabular-nums ${over ? "text-destructive font-semibold" : "text-muted-foreground"}`}>
                      {formatCurrency(spent)} / {formatCurrency(limit)}
                    </span>
                    <button
                      onClick={() => onRemoveBudget(cat)}
                      className="p-0.5 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <X className="h-3 w-3" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      over ? "bg-destructive" : pct > 80 ? "bg-amber-500" : "bg-primary"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
