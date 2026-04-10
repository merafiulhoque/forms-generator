// app/(dashboard)/td-bill/components/BillPreview.tsx
'use client';

import { TDEntry, BillHeaderData } from '@/types';
import SignatureBlock from './SignatureBlock';
import { numberToWords } from '@/utils/numberToWords';
import { calculateTotals } from '@/utils/calculations';

interface BillPreviewProps {
  entries: TDEntry[];
  headerData: BillHeaderData;
  onBack: () => void;
}

export default function BillPreview({ entries, headerData, onBack }: BillPreviewProps) {
  const { totalDeposit, totalIncentive } = calculateTotals(entries);
  
  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };
  
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-xl border border-gray-800 p-6">
      {/* Header */}
      <div className="text-center border-b-2 border-emerald-600 pb-4 mb-6">
        <h2 className="text-xl font-bold text-amber-400 tracking-wide">भारतीय डाक • INDIA POST</h2>
        <p className="text-xs font-semibold text-emerald-500 mt-1">BPM INCENTIVE BILL FOR TERM DEPOSITE ACCOUNTS</p>
        <div className="inline-block bg-gray-800/50 rounded-full px-4 py-1.5 mt-3">
          <p className="text-xs text-gray-300">
            <strong>Month:</strong> {headerData.month || "___"} {headerData.year} |{" "}
            <strong>BO:</strong> {headerData.boName || "___"} |{" "}
            <strong>SO:</strong> {headerData.soName || "___"}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-xs border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-gray-800/50">
              {["Sl.", "TD A/C No.", "A/C Open Date", "Depositor", "Amount (₹)", "Term", "Rate", "Incentive (₹)"].map(h => (
                <th key={h} className="p-2 border border-gray-700 text-amber-400 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, i) => {
              const amt = parseFloat(entry.amount) || 0;
              const inc = amt * entry.rate / 100;
              return (
                <tr key={entry.id} className={i % 2 === 0 ? 'bg-gray-900/30' : 'bg-gray-900/50'}>
                  <td className="p-2 border border-gray-700 text-center text-gray-400">{i + 1}</td>
                  <td className="p-2 border border-gray-700 text-white">{entry.acNo || "-"}</td>
                  <td className="p-2 border border-gray-700 text-center text-white">{formatDate(entry.acOpenDate)}</td>
                  <td className="p-2 border border-gray-700 text-white">{entry.depositor || "-"}</td>
                  <td className="p-2 border border-gray-700 text-right text-white">
                    {amt > 0 ? amt.toLocaleString('en-IN', { minimumFractionDigits: 2 }) : "-"}
                  </td>
                  <td className="p-2 border border-gray-700 text-center text-white">{entry.term} Yr</td>
                  <td className="p-2 border border-gray-700 text-center text-white">{entry.rate}%</td>
                  <td className="p-2 border border-gray-700 text-right text-emerald-500 font-bold">
                    {inc > 0 ? inc.toLocaleString('en-IN', { minimumFractionDigits: 2 }) : "-"}
                  </td>
                </tr>
              );
            })}
            <tr className="bg-gray-800/50">
              <td colSpan={4} className="p-2 border border-gray-700 text-right text-amber-400 font-bold">TOTAL</td>
              <td className="p-2 border border-gray-700 text-right text-amber-400 font-bold">
                {totalDeposit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </td>
              <td colSpan={2} className="border border-gray-700" />
              <td className="p-2 border border-gray-700 text-right text-emerald-500 font-bold">
                {totalIncentive.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Signature Blocks */}
      <div className="space-y-3">
        <SignatureBlock
          label="Total Incentive Amount Claimed"
          value={`₹ ${totalIncentive.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
          words={numberToWords(totalIncentive)}
          signatureLabel="Signature of BPM"
        />
        
        <SignatureBlock
          label="Verified Total Amount of Deposit"
          value={`₹ ${totalDeposit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
          words={numberToWords(totalDeposit)}
          signatureLabel="Signature of SPM"
        />
        
        <SignatureBlock
          label={`Approved & Credited to BPM A/C: ${headerData.bpmAcNo || "_________"}`}
          value={`₹ ${totalIncentive.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
          signatureLabel="Signature of SPM"
        />
        
        <SignatureBlock
          label="BPM Received Incentive Amount"
          value={`₹ ${totalIncentive.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
          words={numberToWords(totalIncentive)}
          signatureLabel="Signature of BPM"
        />
      </div>

      <button
        onClick={onBack}
        className="w-full mt-6 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg text-sm font-medium transition-colors border border-gray-700"
      >
        ← Back to Data Entry
      </button>
    </div>
  );
}