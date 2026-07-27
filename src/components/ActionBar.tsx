import { useState } from 'react';
import {
  FileText, Image as ImageIcon, FileType, FileDown, MessageCircle, Loader2, Check,
} from 'lucide-react';
import type { InvoiceData, PastelColor } from '@/types';
import {
  exportPNG, exportJPG, exportPDF, exportWord, shareToWhatsApp, type ExportContext,
} from '@/utils/exporters';

interface ActionBarProps {
  getExportContext: () => ExportContext | null;
  data: InvoiceData;
  invoiceNumber: string;
}

type ExportKind = 'pdf' | 'png' | 'jpg' | 'word';

export default function ActionBar({ getExportContext, data, invoiceNumber }: ActionBarProps) {
  const [busy, setBusy] = useState<ExportKind | null>(null);
  const [lastDone, setLastDone] = useState<ExportKind | null>(null);

  const runExport = async (kind: ExportKind) => {
    const ctx = getExportContext();
    if (!ctx) return;
    setBusy(kind);
    setLastDone(null);
    try {
      if (kind === 'pdf') await exportPDF(ctx);
      if (kind === 'png') await exportPNG(ctx);
      if (kind === 'jpg') await exportJPG(ctx);
      if (kind === 'word') await exportWord(ctx);
      setLastDone(kind);
      setTimeout(() => setLastDone(null), 1800);
    } catch (err) {
      console.error('Export failed', err);
      alert('Maaf, ekspor gagal. Coba lagi ya.');
    } finally {
      setBusy(null);
    }
  };

  const buttons: { kind: ExportKind; label: string; icon: typeof FileText }[] = [
    { kind: 'pdf', label: 'PDF', icon: FileText },
    { kind: 'png', label: 'PNG', icon: ImageIcon },
    { kind: 'jpg', label: 'JPG', icon: ImageIcon },
    { kind: 'word', label: 'Word', icon: FileType },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
      <h3 className="text-xs font-semibold text-gray-700 mb-3 flex items-center gap-1.5">
        <FileDown className="w-3.5 h-3.5 text-gray-400" />
        Export & Share
      </h3>

      <div className="grid grid-cols-4 gap-2">
        {buttons.map(({ kind, label, icon: Icon }) => {
          const isBusy = busy === kind;
          const isDone = lastDone === kind;
          return (
            <button
              key={kind}
              onClick={() => runExport(kind)}
              disabled={busy !== null}
              className={`flex flex-col items-center gap-1 py-3 rounded-xl text-[11px] font-medium border transition active:scale-95 disabled:opacity-50 ${
                isDone
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {isBusy ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isDone ? (
                <Check className="w-4 h-4" />
              ) : (
                <Icon className="w-4 h-4" />
              )}
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <button
        onClick={() => shareToWhatsApp(data, invoiceNumber)}
        className="mt-2 w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB855] text-white text-sm font-medium py-3 rounded-xl transition active:scale-[0.98]"
      >
        <MessageCircle className="w-4 h-4" />
        Share ke WhatsApp
      </button>
    </div>
  );
}
