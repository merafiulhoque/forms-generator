// app/(dashboard)/td-bill/components/SignatureBlock.tsx
'use client';

interface SignatureBlockProps {
  label: string;
  value: string;
  words?: string;
  signatureLabel: string;
}

export default function SignatureBlock({ label, value, words, signatureLabel }: SignatureBlockProps) {
  return (
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div className="flex-1">
        <p className="text-xs font-semibold text-gray-400 mb-1">{label}</p>
        <p className="text-base font-bold text-amber-400">{value}</p>
        {words && (
          <p className="text-xs text-gray-500 mt-1">{words}</p>
        )}
      </div>
      
      <div className="min-w-[160px] text-center">
        <div className="border-b border-emerald-600 pb-1 mb-1">
          <p className="text-xs text-emerald-500 font-semibold">({signatureLabel})</p>
        </div>
        <p className="text-xs text-gray-500">Authorized Signatory</p>
      </div>
    </div>
  );
}