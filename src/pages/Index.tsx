import { useExpenses } from "@/hooks/useExpenses";
import { useTheme } from "@/hooks/useTheme";
import { formatCurrency, exportToCSV, exportToPDF } from "@/lib/expenses";
import { useToast } from "@/hooks/use-toast";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import ExpenseChart from "@/components/ExpenseChart";
import ThemeToggle from "@/components/ThemeToggle";
import CurrencyConverter from "@/components/CurrencyConverter";
import BudgetLimitsCard from "@/components/BudgetLimits";
import DailySpendingChart from "@/components/DailySpendingChart";
import RecurringExpenses from "@/components/RecurringExpenses";
import ExpenseInsights from "@/components/ExpenseInsights";
import { Download } from "lucide-react";

const Index = () => {
  const {
    expenses, filtered, search, setSearch,
    categoryFilter, setCategoryFilter,
    addExpense, updateExpense, deleteExpense,
    totalFiltered, totalAll, count,
    budgets, setBudget, removeBudget, getCategorySpending,
    getDailySpending,
    recurring, addRecurring, deleteRecurring,
  } = useExpenses();

  const { dark, toggle } = useTheme();
  const { toast } = useToast();

  const categorySpending = getCategorySpending();
  const dailySpending = getDailySpending();

  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src="/expense_tracker.jpg"
              alt="Expense Tracker"
              className="h-12 w-12 rounded-full object-cover"
            />
            <h1 className="text-base font-semibold tracking-tight">
              Expense Tracker
            </h1>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">

            {/* CSV Export */}
            <button
              onClick={() => {
                exportToCSV(expenses);
                toast({
                  title: "CSV Exported",
                  description: "CSV file downloaded.",
                });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-3"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden sm:inline">CSV</span>
            </button>

            {/* PDF Export */}
            <button
              onClick={() => {
                exportToPDF(expenses);
                toast({
                  title: "PDF Exported",
                  description: "PDF file downloaded.",
                });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium bg-primary text-white hover:bg-primary/80 h-10 px-3"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden sm:inline">PDF</span>
            </button>

            {/* Theme Toggle */}
            <ThemeToggle dark={dark} toggle={toggle} />

          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

          <div className="bg-card rounded-xl finance-shadow p-4">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Monthly Spend
            </p>
            <p className="text-2xl font-bold mt-1">
              {formatCurrency(totalAll)}
            </p>
          </div>

          <div className="bg-card rounded-xl finance-shadow p-4">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Filtered Total
            </p>
            <p className="text-2xl font-bold mt-1">
              {formatCurrency(totalFiltered)}
            </p>
          </div>

          <div className="bg-card rounded-xl finance-shadow p-4 hidden sm:block">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Entries
            </p>
            <p className="text-2xl font-bold mt-1">{count}</p>
          </div>

        </div>

        {/* Currency Converter */}
        <CurrencyConverter totalUSD={totalAll} />

        {/* Daily Spending Chart */}
        <DailySpendingChart data={dailySpending} />

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT SIDE */}
          <div className="lg:col-span-1 space-y-6">
{/* By Category Section */}
<div className="space-y-3">

  {/* Heading Card */}
  <div className="bg-card rounded-xl finance-shadow p-4">
    <h2 className="text-sm font-semibold text-teal-500 tracking-tight">
      By Category
    </h2>
  </div>

  {/* Chart Card */}
  <div className="bg-card rounded-xl finance-shadow p-5">
    <ExpenseChart expenses={expenses} />
  </div>

</div>

            <BudgetLimitsCard
              budgets={budgets}
              spending={categorySpending}
              onSetBudget={setBudget}
              onRemoveBudget={removeBudget}
            />

            <RecurringExpenses
              recurring={recurring}
              onAdd={(data) => {
                addRecurring(data);
                toast({
                  title: "Recurring expense added",
                  description: `${data.name} on day ${data.dayOfMonth}`,
                });
              }}
              onDelete={(id) => {
                deleteRecurring(id);
                toast({ title: "Recurring expense removed" });
              }}
            />

            {/* Add Expense Section */}
<div className="space-y-3">

  {/* Heading Card */}
  <div className="bg-card rounded-xl finance-shadow p-4">
    <h2 className="text-sm font-semibold text-teal-500 tracking-tight">
      Add Expense
    </h2>
  </div>

  {/* Form Card */}
  <div className="bg-card rounded-xl finance-shadow p-5">
    <ExpenseForm
      onSubmit={(data) => {
        addExpense(data);
        toast({
          title: "Expense added",
          description: `${data.name} — ${formatCurrency(data.amount)}`,
        });
      }}
    />
  </div>

</div>

          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-2 space-y-6">

            <div className="bg-card rounded-xl finance-shadow overflow-hidden">

              {/* Search */}
              <div className="p-4 space-y-3">

                <div className="flex items-center gap-3">

                  <div className="flex-1">
                    <SearchBar value={search} onChange={setSearch} />
                  </div>

                  <div className="w-48 hidden sm:block">
                    <CategoryFilter
                      value={categoryFilter}
                      onChange={setCategoryFilter}
                    />
                  </div>

                </div>

                <div className="sm:hidden">
                  <CategoryFilter
                    value={categoryFilter}
                    onChange={setCategoryFilter}
                  />
                </div>

              </div>

              {/* Expense List */}
              <div className="px-4 pb-4 h-[480px] overflow-y-auto">

                <ExpenseList
                  expenses={filtered}
                  onUpdate={(id, data) => {
                    updateExpense(id, data);
                    toast({ title: "Expense updated" });
                  }}
                  onDelete={(id) => {
                    deleteExpense(id);
                    toast({ title: "Expense deleted" });
                  }}
                />

              </div>

            </div>

            {/* Insights Container */}
            <div className="bg-card rounded-xl finance-shadow p-5">
              <ExpenseInsights expenses={expenses} />
            </div>
         
          </div>

        </div>

      </main>
<footer className="mt-10 bg-card rounded-xl finance-shadow p-4 text-center text-sm space-y-1">
  <p className="text-teal-500">&copy; {new Date().getFullYear()} Expense Tracker</p>
  <div className="flex justify-center gap-4">
    <a href="https://github.com/bruntha24" className="text-teal-500 hover:text-teal-600 hover:underline">
      GitHub
    </a>
    <a href="https://www.linkedin.com/in/m-bruntha-5a3a57308/" className="text-teal-500 hover:text-teal-600 hover:underline">
      LinkedIn
    </a>
  </div>
</footer>
    </div>
  );
};

export default Index;

