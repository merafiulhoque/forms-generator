// app/(dashboard)/td-bill/components/EntryCard.tsx
'use client';

import { TDEntry } from '@/types';

interface EntryCardProps {
  entry: TDEntry;
  index: number;
  onUpdate: (id: number, field: string, value: string) => void;
  onRemove: (id: number) => void;
  canRemove: boolean;
}

export default function EntryCard({ entry, index, onUpdate, onRemove, canRemove }: EntryCardProps) {
  const amt = parseFloat(entry.amount) || 0;
  const incentive = amt * entry.rate / 100;
  
  // Format date for display
  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not set';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };
  
  return (
    <div className="lg:hidden bg-gray-900/50 rounded-xl border border-gray-800 p-4 mb-3">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-emerald-500 font-semibold">Entry #{index + 1}</span>
        <button
          onClick={() => onRemove(entry.id)}
          disabled={!canRemove}
          className={`text-xl ${canRemove ? 'text-red-500' : 'text-gray-600'}`}
        >
          ×
        </button>
      </div>
      
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">TD Account No.</label>
            <input
              type="text"
              value={entry.acNo}
              onChange={(e) => onUpdate(entry.id, "acNo", e.target.value)}
              placeholder="Account number"
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>
          
          <div>
            <label className="block text-xs text-gray-400 mb-1">A/C Open Date</label>
            <input
              type="date"
              value={entry.acOpenDate}
              onChange={(e) => onUpdate(entry.id, "acOpenDate", e.target.value)}
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-xs text-gray-400 mb-1">Depositor Name</label>
          <input
            type="text"
            value={entry.depositor}
            onChange={(e) => onUpdate(entry.id, "depositor", e.target.value)}
            placeholder="Depositor name"
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>
        
        <div>
          <label className="block text-xs text-gray-400 mb-1">Deposit Amount (₹)</label>
          <input
            type="number"
            value={entry.amount}
            onChange={(e) => onUpdate(entry.id, "amount", e.target.value)}
            placeholder="0.00"
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white text-right focus:border-emerald-500 focus:outline-none"
          />
        </div>
        
        <div>
          <label className="block text-xs text-gray-400 mb-1">Term</label>
          <select
            value={entry.term}
            onChange={(e) => onUpdate(entry.id, "term", e.target.value)}
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
          >
            <option value="1">1 Year</option>
            <option value="2">2 Years</option>
            <option value="3">3 Years</option>
            <option value="5">5 Years</option>
          </select>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Rate (%)</label>
            <div className="bg-gray-800/30 rounded-lg px-3 py-2 text-sm text-emerald-500 font-bold">
              {entry.rate}%
            </div>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Incentive (₹)</label>
            <div className={`bg-gray-800/30 rounded-lg px-3 py-2 text-sm font-bold text-right ${incentive > 0 ? 'text-emerald-500' : 'text-gray-500'}`}>
              {incentive > 0 ? `₹ ${incentive.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}