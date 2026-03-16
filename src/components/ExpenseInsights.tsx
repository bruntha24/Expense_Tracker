import { Expense, formatCurrency, CATEGORIES } from "@/lib/expenses";

interface Props {
  expenses: Expense[];
}

const ExpenseInsights = ({ expenses }: Props) => {
  if (!expenses.length) {
    return (
      <div className="bg-card rounded-xl finance-shadow p-5">
        <h2 className="text-sm font-semibold mb-2">Insights</h2>
        <p className="text-sm text-muted-foreground">No data yet</p>
      </div>
    );
  }

  const highest = expenses.reduce((max, e) => (e.amount > max.amount ? e : max));
  const lowest = expenses.reduce((min, e) => (e.amount < min.amount ? e : min));
  const avg = expenses.reduce((sum, e) => sum + e.amount, 0) / expenses.length;

  const categories: Record<string, number> = {};
  const categoryTotals: Record<string, number> = {};

  expenses.forEach((e) => {
    categories[e.category] = (categories[e.category] || 0) + 1;
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
  });

  const mostUsedCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0][0];
  const lastExpense = expenses[expenses.length - 1];
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="bg-card rounded-xl finance-shadow p-5">
      <h2 className="text-sm font-semibold mb-4 tracking-tight">
        Expense Insights
      </h2>

      <div className="space-y-3 text-sm">

        {/* Total Expenses */}
        <div className="flex flex-col sm:flex-row justify-between">
          <span className="text-muted-foreground">Total Expenses</span>
          <span className="font-medium mt-1 sm:mt-0">{formatCurrency(total)}</span>
        </div>

        {/* Number of Entries */}
        <div className="flex flex-col sm:flex-row justify-between">
          <span className="text-muted-foreground">Number of Entries</span>
          <span className="font-medium mt-1 sm:mt-0">{expenses.length}</span>
        </div>

        {/* Highest Expense */}
        <div className="flex flex-col sm:flex-row justify-between">
          <span className="text-muted-foreground">Highest Expense</span>
          <span className="font-medium mt-1 sm:mt-0">
            {highest.name} ({formatCurrency(highest.amount)})
          </span>
        </div>

        {/* Lowest Expense */}
        <div className="flex flex-col sm:flex-row justify-between">
          <span className="text-muted-foreground">Lowest Expense</span>
          <span className="font-medium mt-1 sm:mt-0">
            {lowest.name} ({formatCurrency(lowest.amount)})
          </span>
        </div>

        {/* Average Expense */}
        <div className="flex flex-col sm:flex-row justify-between">
          <span className="text-muted-foreground">Average Expense</span>
          <span className="font-medium mt-1 sm:mt-0">{formatCurrency(avg)}</span>
        </div>

        {/* Top Category */}
        <div className="flex flex-col sm:flex-row justify-between">
          <span className="text-muted-foreground">Top Category</span>
          <span className="font-medium mt-1 sm:mt-0">{mostUsedCategory}</span>
        </div>

        {/* Last Expense */}
        <div className="flex flex-col sm:flex-row justify-between">
          <span className="text-muted-foreground">Last Expense</span>
          <span className="font-medium mt-1 sm:mt-0">
            {lastExpense.name} ({formatCurrency(lastExpense.amount)})
          </span>
        </div>

        {/* Totals by Category */}
        <div className="mt-2 text-xs text-muted-foreground">
          <span className="font-medium mb-1 block">Totals by Category:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {CATEGORIES.map((cat) => (
              <div key={cat} className="flex justify-between">
                <span>{cat}</span>
                <span>{formatCurrency(categoryTotals[cat] || 0)}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ExpenseInsights;