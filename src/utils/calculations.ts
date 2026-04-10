// lib/utils/calculations.ts
import { TDEntry } from '@/types';

export const calculateTotals = (entries: TDEntry[]) => {
  const totalDeposit = entries.reduce((sum, entry) => sum + (parseFloat(entry.amount) || 0), 0);
  const totalIncentive = entries.reduce((sum, entry) => {
    const amt = parseFloat(entry.amount) || 0;
    return sum + (amt * entry.rate / 100);
  }, 0);
  
  return { totalDeposit, totalIncentive };
};

export const emptyEntry = (): TDEntry => ({
  id: Date.now() + Math.random(),
  acNo: "",
  acOpenDate: "", // New field
  depositor: "",
  amount: "",
  term: "1",
  rate: 0.5
});