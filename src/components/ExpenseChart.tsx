import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Expense, getCategoryTotals, formatCurrency } from "@/lib/expenses";

const COLORS = [
  "hsl(158, 64%, 42%)",
  "hsl(158, 50%, 55%)",
  "hsl(158, 40%, 65%)",
  "hsl(158, 30%, 75%)",
  "hsl(158, 20%, 82%)",
];

interface Props {
  expenses: Expense[];
}

export default function ExpenseChart({ expenses }: Props) {
  const data = getCategoryTotals(expenses);

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[200px]">
        <div className="w-[120px] h-[120px] rounded-full bg-muted/50 animate-pulse" />
      </div>
    );
  }

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="space-y-3">
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={2}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{
              background: "hsl(var(--card))",
              border: "none",
              borderRadius: "8px",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
              fontSize: "13px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="space-y-1.5">
        {data.map((item, i) => (
          <div key={item.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              <span className="text-muted-foreground">{item.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="tabular-nums font-medium">{formatCurrency(item.value)}</span>
              <span className="text-xs text-muted-foreground tabular-nums w-10 text-right">
                {((item.value / total) * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
