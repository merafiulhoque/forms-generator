// app/(dashboard)/td-bill/components/BillHeader.tsx
'use client';

import { BillHeaderData, MONTHS } from '@/types';

interface BillHeaderProps {
  data: BillHeaderData;
  onChange: (field: keyof BillHeaderData, value: string) => void;
}

export default function BillHeader({ data, onChange }: BillHeaderProps) {
  const currentYear = new Date().getFullYear();
  
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-xl border border-gray-800 p-5 mb-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-1 h-5 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full" />
        <h3 className="text-xs font-bold text-emerald-500 uppercase tracking-wider">
          Bill Header Details
        </h3>
        {/* Show indicator if values are from profile */}
        {(data.boName || data.soName) && (
          <span className="text-xs text-green-500 ml-2 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            From profile
          </span>
        )}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">
            Month
          </label>
          <select
            value={data.month}
            onChange={(e) => onChange('month', e.target.value)}
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
          >
            <option value="">Select month</option>
            {MONTHS.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">
            Year
          </label>
          <input
            type="number"
            value={data.year}
            onChange={(e) => onChange('year', e.target.value.replace(/\D/g, ''))}
            min="2000"
            max={currentYear + 10}
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
          />
        </div>
        
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">
            Branch Post Office (BO)
          </label>
          <input
            type="text"
            value={data.boName}
            // onChange={(e) => onChange('boName', e.target.value.replace(/[^a-zA-Z\s]/g, ''))}
            disabled
            placeholder="Enter BO name"
            className={`w-full bg-gray-800/50 border rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all ${
              data.boName ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-gray-700'
            }`}
          />
        </div>
        
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">
            Account with SO
          </label>
          <input
            type="text"
            value={data.soName}
            // onChange={(e) => onChange('soName', e.target.value.replace(/[^a-zA-Z\s]/g, ''))}
            disabled
            placeholder="Enter SO name"
            className={`w-full bg-gray-800/50 border rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all ${
              data.soName ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-gray-700'
            }`}
          />
        </div>
      </div>
    </div>
  );
}