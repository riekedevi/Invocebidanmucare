import type { InvoiceData, PastelColor } from '@/types';
import { formatIDR, formatDateID, CLINIC_NAME, CLINIC_TAGLINE } from '@/types';
import { LogoCircle, FooterNote, SignatureBlock } from './shared';

interface Props {
  data: InvoiceData;
  color: PastelColor;
  invoiceNumber: string;
}

export default function ClassicTemplate({ data, color, invoiceNumber }: Props) {
  return (
    <div className="bg-white p-6" style={{ width: '100%' }}>
      <div className="border-2 rounded-lg" style={{ borderColor: color.accent }}>
        {/* Top accent bar */}
        <div className="h-2" style={{ background: color.accent }} />

        <div className="p-5">
          <div className="flex items-center gap-4 mb-5 pb-4 border-b" style={{ borderColor: color.border }}>
            <LogoCircle size={56} ring={color.accentSoft} />
            <div className="flex-1">
              <h1
                className="text-xl font-bold tracking-tight"
                style={{ color: color.accentText, fontFamily: 'Georgia, serif' }}
              >
                {CLINIC_NAME}
              </h1>
              <p className="text-xs italic" style={{ color: color.accentText, opacity: 0.8 }}>
                {CLINIC_TAGLINE}
              </p>
            </div>
            <div className="text-right">
              <p
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: color.accentText }}
              >
                Invoice
              </p>
              <p className="text-[10px] text-gray-400">No. {invoiceNumber}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">Klien</p>
              <p className="text-sm text-gray-800 font-semibold">{data.name || '-'}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">Tanggal</p>
              <p className="text-sm text-gray-800 font-medium">{formatDateID(data.date)}</p>
            </div>
          </div>

          <div className="mb-5">
            <div
              className="flex items-center gap-2 mb-3 pb-1 border-b"
              style={{ borderColor: color.border }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: color.accent }}
              />
              <p
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: color.accentText }}
              >
                Treatment yang Diambil
              </p>
            </div>
            {data.treatments.length === 0 ? (
              <p className="text-xs text-gray-400 italic">Belum ada treatment</p>
            ) : (
              <ol className="space-y-2">
                {data.treatments.map((t, i) => (
                  <li key={t.id} className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="flex items-baseline gap-2 text-gray-700">
                      <span className="text-xs" style={{ color: color.accentText }}>
                        {i + 1}.
                      </span>
                      {t.name || `Treatment ${i + 1}`}
                    </span>
                    {t.price > 0 && (
                      <span className="text-gray-800 font-medium shrink-0">
                        {formatIDR(t.price)}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </div>

          {data.notes && (
            <p className="text-xs text-gray-500 italic mb-4">Catatan: {data.notes}</p>
          )}

          <div
            className="flex items-center justify-between px-4 py-3 rounded-md border-2 mb-4"
            style={{ borderColor: color.accent, background: color.accentSoft }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: color.accentText }}>
              Total
            </span>
            <span className="text-xl font-bold" style={{ color: color.accentText }}>
              {formatIDR(data.total)}
            </span>
          </div>

          <SignatureBlock data={data} color={color} />

          <div className="pt-3 border-t" style={{ borderColor: color.border }}>
            <p className="text-center text-xs italic" style={{ color: color.accentText }}>
              Terima kasih atas kepercayaan Anda kepada {CLINIC_NAME}
            </p>
          </div>
        </div>
      </div>

      <p className="text-center text-[10px] text-gray-300 mt-3">
        {CLINIC_TAGLINE} · #{invoiceNumber}
      </p>
    </div>
  );
}
