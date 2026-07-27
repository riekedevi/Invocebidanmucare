import type { InvoiceData, PastelColor } from '@/types';
import { formatIDR, formatDateID, CLINIC_NAME, CLINIC_TAGLINE } from '@/types';
import { LogoCircle, FooterNote, SignatureBlock } from './shared';

interface Props {
  data: InvoiceData;
  color: PastelColor;
  invoiceNumber: string;
}

export default function ModernTemplate({ data, color, invoiceNumber }: Props) {
  return (
    <div className="bg-white overflow-hidden" style={{ width: '100%' }}>
      {/* Header with soft gradient accent */}
      <div
        className="px-6 pt-6 pb-8 relative"
        style={{
          background: `linear-gradient(135deg, ${color.accentSoft} 0%, #ffffff 100%)`,
        }}
      >
        <div className="flex items-center gap-4">
          <LogoCircle size={64} ring="#ffffff" />
          <div className="flex-1">
            <h1 className="text-xl font-bold tracking-tight" style={{ color: color.accentText }}>
              {CLINIC_NAME}
            </h1>
            <p className="text-xs" style={{ color: color.accentText, opacity: 0.75 }}>
              {CLINIC_TAGLINE}
            </p>
          </div>
          <div className="text-right">
            <div
              className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold"
              style={{ background: color.accent, color: '#ffffff' }}
            >
              INVOICE
            </div>
            <p className="text-[10px] text-gray-500 mt-1">#{invoiceNumber}</p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-5">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-gray-400">Nama Klien</p>
              <p className="text-gray-800 font-semibold">{data.name || '-'}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-gray-400">Tanggal Treatment</p>
              <p className="text-gray-800 font-medium">{formatDateID(data.date)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 mb-5">
        <p className="text-xs uppercase tracking-wider mb-3 font-semibold" style={{ color: color.accentText }}>
          Rincian Treatment
        </p>
        {data.treatments.length === 0 ? (
          <p className="text-xs text-gray-400 italic">Belum ada treatment</p>
        ) : (
          <div className="space-y-2">
            {data.treatments.map((t, i) => (
              <div
                key={t.id}
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{ background: i % 2 === 0 ? color.accentSoft : '#F9FAFB' }}
              >
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-semibold shrink-0"
                  style={{ background: '#ffffff', color: color.accentText }}
                >
                  {i + 1}
                </span>
                <span className="flex-1 text-sm text-gray-800">{t.name || `Treatment ${i + 1}`}</span>
                {t.price > 0 && (
                  <span className="text-sm font-semibold" style={{ color: color.accentText }}>
                    {formatIDR(t.price)}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="px-6 mb-4">
        <div
          className="rounded-2xl p-5 flex items-center justify-between"
          style={{ background: color.accent }}
        >
          <div>
            <p className="text-[10px] uppercase tracking-wider text-white opacity-80">Total Biaya</p>
            <p className="text-2xl font-bold text-white tracking-tight">{formatIDR(data.total)}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider text-white opacity-80">Pembayaran</p>
            <p className="text-sm font-medium text-white">Tunai / Transfer</p>
          </div>
        </div>
      </div>

      {data.notes && (
        <p className="text-xs text-gray-500 italic px-6 mb-3">Catatan: {data.notes}</p>
      )}

      <div className="px-6">
        <SignatureBlock data={data} color={color} />
      </div>

      <div className="px-6 pb-6">
        <FooterNote color={color} />
      </div>
    </div>
  );
}
