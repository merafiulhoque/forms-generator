// app/(dashboard)/td-bill/components/EntryTable.tsx
'use client';

import { TDEntry, TERM_RATES } from '@/types';

interface EntryTableProps {
  entries: TDEntry[];
  onUpdate: (id: number, field: string, value: string) => void;
  onRemove: (id: number) => void;
}

export default function EntryTable({ entries, onUpdate, onRemove }: EntryTableProps) {
  return (
    <div className="hidden lg:block overflow-x-auto">
      {/* Table Header */}
      <div className="grid grid-cols-[40px_1fr_1fr_1.4fr_1fr_90px_80px_100px_40px] gap-2 px-4 py-3 bg-gray-800/30 rounded-lg mb-2 border border-gray-700 min-w-[1200px]">
        {["Sl.", "TD A/C No.", "A/C Open Date", "Name of Depositor", "Deposit Amt (₹)", "Term", "Rate", "Incentive (₹)", ""].map(h => (
          <div key={h} className={`text-xs font-bold text-gray-400 ${h.includes("Amt") || h.includes("Incentive") ? "text-right" : ""}`}>
            {h}
          </div>
        ))}
      </div>

      {/* Table Body */}
      {entries.map((entry, index) => {
        const amt = parseFloat(entry.amount) || 0;
        const incentive = amt * entry.rate / 100;
        
        return (
          <div
            key={entry.id}
            className={`grid grid-cols-[40px_1fr_1fr_1.4fr_1fr_90px_80px_100px_40px] gap-2 px-4 py-2 border-b border-gray-800 items-center min-w-[1200px] ${
              index % 2 === 0 ? 'bg-gray-900/30' : 'bg-gray-900/50'
            }`}
          >
            <div className="text-sm text-gray-400 font-medium text-center">{index + 1}</div>
            
            <input
              type="text"
              value={entry.acNo}
              onChange={(e) => onUpdate(entry.id, "acNo", e.target.value.replace(/\D/g, ''))}
              placeholder="Account number"
              className="bg-gray-800/50 border border-gray-700 rounded-lg px-2 py-1.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
            
            <input
              type="date"
              value={entry.acOpenDate}
              onChange={(e) => onUpdate(entry.id, "acOpenDate", e.target.value)}
              className="bg-gray-800/50 border border-gray-700 rounded-lg px-2 py-1.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
            
            <input
              type="text"
              value={entry.depositor}
              onChange={(e) => onUpdate(entry.id, "depositor", e.target.value.replace(/[^a-zA-Z\s]/g, ''))}
              placeholder="Depositor name"
              className="bg-gray-800/50 border border-gray-700 rounded-lg px-2 py-1.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
            
            <input
              type="number"
              value={entry.amount}
              onChange={(e) => onUpdate(entry.id, "amount", e.target.value.replace(/\D/g, ''))}
              placeholder="0.00"
              className="bg-gray-800/50 border border-gray-700 rounded-lg px-2 py-1.5 text-sm text-white text-right focus:border-emerald-500 focus:outline-none"
            />
            
            <select
              value={entry.term}
              onChange={(e) => onUpdate(entry.id, "term", e.target.value)}
              className="bg-gray-800/50 border border-gray-700 rounded-lg px-2 py-1.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="1">1 Year</option>
              <option value="2">2 Years</option>
              <option value="3">3 Years</option>
              <option value="5">5 Years</option>
            </select>
            
            <div className="text-sm text-emerald-500 font-bold bg-gray-800/30 rounded-lg px-2 py-1.5 text-center">
              {entry.rate}%
            </div>
            
            <div className={`text-sm font-bold text-right px-2 py-1.5 ${incentive > 0 ? 'text-emerald-500' : 'text-gray-500'}`}>
              {incentive > 0 ? `₹ ${incentive.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}
            </div>
            
            <button
              onClick={() => onRemove(entry.id)}
              disabled={entries.length <= 1}
              className={`text-xl ${entries.length > 1 ? 'text-red-500 hover:text-red-400' : 'text-gray-600'} transition-colors`}
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}