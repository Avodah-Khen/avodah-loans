import { useState } from "react";
import { LOAN_TYPES } from "./loans";

export const EMI_LIMITS = {
  amount: { min: 50_000, max: 50_000_000, step: 50_000 },
  rate: { min: 5, max: 24, step: 0.05 },
  years: { min: 1, max: 30, step: 1 },
};
export const clamp = (v, { min, max }) => Math.min(max, Math.max(min, v));

/** Shared EMI calculator state (home section + EMI page). `preset` fills a loan type's typical values. */
export function useEmiInputs() {
  const [typeId, setTypeId] = useState("home");
  const [amount, setAmount] = useState(5_000_000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const preset = (t) => {
    setTypeId(t.id);
    setAmount(clamp(t.defaultAmount, EMI_LIMITS.amount));
    setRate(t.from);
    setYears(t.defaultTenure);
  };
  return { typeId, type: LOAN_TYPES.find((t) => t.id === typeId), amount, rate, years, setAmount, setRate, setYears, preset };
}
