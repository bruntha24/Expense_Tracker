import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expense, formatCurrency } from "@/lib/expenses";
import { Pencil, Trash2, X } from "lucide-react";
import ExpenseForm from "./ExpenseForm";
import { format, parseISO } from "date-fns";

interface Props {
  expenses: Expense[];
  onUpdate: (id: string, data: Partial<Omit<Expense, "id">>) => void;
  onDelete: (id: string) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Food: "bg-primary/10 text-primary",
  Travel: "bg-chart-2/20 text-chart-2",
  Marketing: "bg-chart-3/20 text-chart-3",
  Utilities: "bg-chart-4/20 text-chart-4",
  Other: "bg-muted text-muted-foreground",
};

const transition = { duration: 0.2, ease: [0.2, 0, 0, 1] as const };

export default function ExpenseList({ expenses, onUpdate, onDelete }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (containerRef.current) {
      const item = containerRef.current.firstElementChild as HTMLElement;
      if (item) {
        const itemHeight = item.offsetHeight;
        const gap = 4; // Tailwind's space-y-1 ≈ 4px
        const visibleCount = 13;
        setMaxHeight(itemHeight * visibleCount + gap * (visibleCount - 1));
      }
    }
  }, [expenses]);

  const renderList = () => (
    <AnimatePresence mode="popLayout">
      {expenses.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-8 text-center text-sm text-muted-foreground"
        >
          No expenses found.
        </motion.div>
      )}

      {expenses.map((expense) => (
        <motion.div
          key={expense.id}
          layout
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={transition}
          className="relative"
        >
          {editingId === expense.id ? (
            <div className="p-3 rounded-lg bg-muted/50">
              <ExpenseForm
                initial={expense}
                onSubmit={(data) => {
                  onUpdate(expense.id, data);
                  setEditingId(null);
                }}
                onCancel={() => setEditingId(null)}
              />
            </div>
          ) : (
            <div className="group flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-muted/50 transition-colors cursor-default">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate">{expense.name}</span>
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                        CATEGORY_COLORS[expense.category] || CATEGORY_COLORS.Other
                      }`}
                    >
                      {expense.category}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {format(parseISO(expense.date), "MMM d, yyyy")}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tabular-nums tracking-tight">
                  {formatCurrency(expense.amount)}
                </span>

                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setEditingId(expense.id)}
                    className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                    aria-label="Edit"
                  >
                    <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>

                  <button
                    onClick={() => setConfirmDeleteId(expense.id)}
                    className="p-1.5 rounded-md hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                    aria-label="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      ))}
    </AnimatePresence>
  );

  return (
    <div
      ref={containerRef}
      className="relative space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent"
      style={{ maxHeight: expenses.length > 13 ? maxHeight : undefined }}
    >
      {renderList()}

      {/* Centered Delete Confirmation */}
      <AnimatePresence>
        {confirmDeleteId && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute inset-0 flex items-center justify-center z-50"
          >
            <div className="bg-card rounded-xl p-5 shadow-lg border border-border w-72 flex flex-col gap-3 relative">
              <button
                onClick={() => setConfirmDeleteId(null)}
                className="absolute top-2 right-2 p-1 text-muted-foreground hover:text-destructive"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="text-sm font-semibold">Confirm Delete?</h3>
              <p className="text-xs text-muted-foreground">
                Are you sure you want to delete{" "}
                <strong>
                  {expenses.find((e) => e.id === confirmDeleteId)?.name}
                </strong>
                ?
              </p>
              <div className="flex justify-end gap-2 mt-2">
                <button
                  onClick={() => setConfirmDeleteId(null)}
                  className="px-3 py-1 text-sm rounded-lg bg-muted hover:bg-muted/80"
                >
                  No
                </button>
                <button
                  onClick={() => {
                    if (confirmDeleteId) onDelete(confirmDeleteId);
                    setConfirmDeleteId(null);
                  }}
                  className="px-3 py-1 text-sm rounded-lg bg-destructive text-white hover:bg-destructive/80"
                >
                  Yes
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}