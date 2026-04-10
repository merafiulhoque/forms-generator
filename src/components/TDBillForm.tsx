// app/(dashboard)/td-bill/components/TDBillForm.tsx
'use client';

import { useState, useCallback, useEffect } from 'react';
import { TDEntry, BillHeaderData, TERM_RATES } from '@/types';
import BillHeader from './BillHeader';
import EntryTable from './EntryTable';
import EntryCard from './EntryCard';
import BillPreview from './BillPreview';
import { emptyEntry, calculateTotals } from '@/utils/calculations';
import { generateTDBillPDF } from '@/utils/pdfGenerator';

interface UserData {
  employeeId: string;
  name: string;
  email: string;
  boName: string;
  soName: string;
  loginTime?: string;
}

export default function TDBillForm() {
  const currentYear = new Date().getFullYear();
  
  // Get user data from localStorage on component mount
  const [userData, setUserData] = useState<UserData | null>(null);
  
  const [headerData, setHeaderData] = useState<BillHeaderData>({
    month: '',
    year: String(currentYear),
    boName: '',
    soName: '',
    bpmAcNo: ''
  });
  
  const [entries, setEntries] = useState<TDEntry[]>([emptyEntry()]);
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form');
  const [generating, setGenerating] = useState(false);

  // Load user data and pre-fill BO/SO names
  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    if (currentUser) {
      const parsedUser: UserData = JSON.parse(currentUser);
      setUserData(parsedUser);
      
      // Auto-populate BO Name and SO Name from user profile
      setHeaderData(prev => ({
        ...prev,
        boName: parsedUser.boName || '',
        soName: parsedUser.soName || ''
      }));
    }
  }, []);

  const { totalDeposit, totalIncentive } = calculateTotals(entries);

  const updateHeader = useCallback((field: keyof BillHeaderData, value: string) => {
    setHeaderData(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateEntry = useCallback((id: number, field: string, value: string) => {
    setEntries(prev => prev.map(e => {
      if (e.id !== id) return e;
      const updated = { ...e, [field]: value };
      if (field === "term") {
        updated.rate = TERM_RATES[value as keyof typeof TERM_RATES] ?? 0.5;
      }
      return updated;
    }));
  }, []);

  const addEntry = () => setEntries(prev => [...prev, emptyEntry()]);
  
  const removeEntry = (id: number) => {
    setEntries(prev => prev.length > 1 ? prev.filter(e => e.id !== id) : prev);
  };

  const handleGeneratePDF = async () => {
    setGenerating(true);
    try {
      await generateTDBillPDF(entries, headerData);
    } catch (err: any) {
      alert("PDF generation failed: " + err.message);
    } finally {
      setGenerating(false);
    }
  };

  const isValid = headerData.month && headerData.boName && headerData.soName;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <div className="max-w-full px-4 py-6">
        {/* User Info Banner - Shows which BO/SO is being used */}
        {userData && (
          <div className="mb-4 p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-lg flex items-center gap-3">
            <div className="p-1.5 bg-indigo-500/20 rounded-lg">
              <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-xs text-indigo-300">
                Creating bill for: <span className="font-semibold text-white">{userData.name}</span>
                <span className="mx-2 text-gray-500">|</span>
                <span className="text-gray-400">BO: {userData.boName}</span>
                <span className="mx-2 text-gray-500">|</span>
                <span className="text-gray-400">SO: {userData.soName}</span>
              </p>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 border-b border-gray-800">
          {(['form', 'preview'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'text-emerald-500 border-b-2 border-emerald-500'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              {tab === 'form' ? '📋 Data Entry' : '👁️ Preview'}
            </button>
          ))}
        </div>

        {activeTab === 'form' ? (
          <>
            <BillHeader data={headerData} onChange={updateHeader} />

            {/* Entries Section */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-xl border border-gray-800 p-5 mb-5">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-1 h-5 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full" />
                  <h3 className="text-xs font-bold text-emerald-500 uppercase tracking-wider">
                    TD Account Entries
                    <span className="font-medium text-gray-400 ml-2">
                      ({entries.length} {entries.length === 1 ? 'entry' : 'entries'})
                    </span>
                  </h3>
                </div>
                <button
                  onClick={addEntry}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                >
                  <span className="text-lg">+</span> Add Entry
                </button>
              </div>

              {/* Desktop Table */}
              <EntryTable
                entries={entries}
                onUpdate={updateEntry}
                onRemove={removeEntry}
              />

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-3">
                {entries.map((entry, index) => (
                  <EntryCard
                    key={entry.id}
                    entry={entry}
                    index={index}
                    onUpdate={updateEntry}
                    onRemove={removeEntry}
                    canRemove={entries.length > 1}
                  />
                ))}
              </div>

              {/* Totals Row - Desktop */}
              <div className="hidden lg:grid grid-cols-[40px_1fr_1fr_1.4fr_1fr_90px_80px_100px_40px] gap-2 px-4 py-3 bg-gray-800/30 rounded-lg mt-3 items-center border border-gray-700 min-w-[1200px]">
                <div />
                <div className="text-sm font-bold text-amber-400 col-span-3">GRAND TOTAL</div>
                <div className="text-base font-bold text-amber-400 text-right">
                  ₹ {totalDeposit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
                <div />
                <div />
                <div className="text-base font-bold text-emerald-500 text-right">
                  ₹ {totalIncentive.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
                <div />
              </div>

              {/* Totals Row - Mobile */}
              <div className="lg:hidden bg-gray-800/30 rounded-lg p-4 mt-3 border border-gray-700">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-amber-400">Total Deposit:</span>
                  <span className="text-base font-bold text-amber-400">
                    ₹ {totalDeposit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-emerald-500">Total Incentive:</span>
                  <span className="text-base font-bold text-emerald-500">
                    ₹ {totalIncentive.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

            {/* BPM Account - Can also auto-populate from user profile if needed */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-xl border border-gray-800 p-5 mb-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1 h-5 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full" />
                <h3 className="text-xs font-bold text-emerald-500 uppercase tracking-wider">
                  Payment & Credit Details
                </h3>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                  BPM Account Number (for credit)
                </label>
                <input
                  type="text"
                  value={headerData.bpmAcNo}
                  onChange={(e) => updateHeader('bpmAcNo', e.target.value)}
                  placeholder="Enter BPM account number"
                  className="w-full max-w-md bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
                />
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGeneratePDF}
              disabled={generating || !isValid}
              className={`w-full py-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                isValid
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-lg shadow-emerald-500/25'
                  : 'bg-gray-800 text-gray-500 cursor-not-allowed'
              }`}
            >
              {generating ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Generating PDF...
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M12 15l-5-5h3V4h4v6h3l-5 5z" fill="currentColor"/>
                    <path d="M5 19h14v-2H5v2z" fill="currentColor"/>
                  </svg>
                  Generate & Download PDF
                </>
              )}
            </button>
          </>
        ) : (
          <BillPreview
            entries={entries}
            headerData={headerData}
            onBack={() => setActiveTab('form')}
          />
        )}
      </div>
    </div>
  );
}