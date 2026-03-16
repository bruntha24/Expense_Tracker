import { CATEGORIES, Category } from "@/lib/expenses";
import { Filter } from "lucide-react";

interface Props {
  value: Category | "All";
  onChange: (v: Category | "All") => void;
}

export default function CategoryFilter({ value, onChange }: Props) {
  return (
    <div className="relative">
      <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as Category | "All")}
        className="flex h-10 w-full rounded-lg border-0 bg-input pl-10 pr-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all text-foreground appearance-none cursor-pointer"
      >
        <option value="All">All Categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}
