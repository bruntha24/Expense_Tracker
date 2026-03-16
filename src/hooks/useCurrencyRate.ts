import { useState, useEffect } from "react";

const CURRENCIES = ["USD", "EUR", "GBP", "INR", "JPY", "CAD", "AUD", "CHF"] as const;
export type CurrencyCode = (typeof CURRENCIES)[number];
export { CURRENCIES };

export function useCurrencyRate(base: CurrencyCode, target: CurrencyCode) {
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (base === target) {
      setRate(1);
      return;
    }
    setLoading(true);
    fetch(`https://api.frankfurter.app/latest?from=${base}&to=${target}`)
      .then((r) => r.json())
      .then((data) => {
        setRate(data.rates?.[target] ?? null);
      })
      .catch(() => setRate(null))
      .finally(() => setLoading(false));
  }, [base, target]);

  return { rate, loading };
}
