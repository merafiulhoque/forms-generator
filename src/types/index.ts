// app/(dashboard)/td-bill/components/types.ts
export interface TDEntry {
  id: number;
  acNo: string;
  acOpenDate: string; // New field
  depositor: string;
  amount: string;
  term: string;
  rate: number;
}

export interface BillHeaderData {
  month: string;
  year: string;
  boName: string;
  soName: string;
  bpmAcNo: string;
}

export const TERM_RATES: Record<string, number> = {
  "1": 0.5,
  "2": 1.0,
  "3": 1.0,
  "5": 2.0,
};

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];