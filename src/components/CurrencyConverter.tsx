import { useState } from "react";
import { useCurrencyRate, CURRENCIES, CurrencyCode } from "@/hooks/useCurrencyRate";
import { formatCurrency } from "@/lib/expenses";
import { ArrowRightLeft, Loader2 } from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

interface Props {
  totalUSD: number;
}

export default function CurrencyConverter({ totalUSD }: Props) {
  const [target, setTarget] = useState<CurrencyCode>("EUR");
  const { rate, loading } = useCurrencyRate("USD", target);

  const converted = rate !== null ? totalUSD * rate : null;

  return (
    <div className="bg-card rounded-xl finance-shadow p-4 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Convert Total
        </p>
        <ArrowRightLeft className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.5} />
      </div>

      <div className="flex items-end gap-3">
        <div className="flex-1">
          <p className="text-xs text-muted-foreground mb-1">USD</p>
          <p className="text-lg font-bold tabular-nums tracking-tight">
            {formatCurrency(totalUSD)}
          </p>
        </div>

        <span className="text-muted-foreground pb-1">=</span>

        <div className="flex-1 text-right">
          <div className="flex justify-end mb-1">
            <Select value={target} onValueChange={(v) => setTarget(v as CurrencyCode)}>
              <SelectTrigger className="h-6 w-20 text-xs border-0 bg-secondary/60 px-2 gap-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CURRENCIES.filter((c) => c !== "USD").map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground ml-auto" />
          ) : converted !== null ? (
            <p className="text-lg font-bold tabular-nums tracking-tight text-primary">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: target,
                minimumFractionDigits: 2,
              }).format(converted)}
            </p>
          ) : (
            <p className="text-sm text-destructive">Unavailable</p>
          )}
        </div>
      </div>

      {rate !== null && !loading && (
        <p className="text-[11px] text-muted-foreground tabular-nums">
          1 USD = {rate.toFixed(4)} {target}
        </p>
      )}
    </div>
  );
}
