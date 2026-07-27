import type { InvoiceData, PastelColor } from '@/types';
import { formatIDR, formatDateID, CLINIC_NAME, CLINIC_TAGLINE } from '@/types';
import { LogoCircle, FooterNote, SignatureBlock } from './shared';

interface Props {
  data: InvoiceData;
  color: PastelColor;
  invoiceNumber: string;
}

export default function MinimalistTemplate({ data, color, invoiceNumber }: Props) {
  return (
    <div className="bg-white p-8" style={{ width: '100%' }}>
      <div className="flex flex-col items-center text-center mb-6">
        <LogoCircle size={72} ring={color.accentSoft} />
        <h1 className="text-lg font-light tracking-[0.15em] uppercase mt-3" style={{ color: color.accentText }}>
          {CLINIC_NAME}
        </h1>
        <div className="w-12 h-px my-2" style={{ background: color.accent }} />
        <p className="text-[10px] tracking-widest uppercase text-gray-400">Invoice</p>
      </div>

      <div className="text-center mb-6">
        <p className="text-[10px] uppercase tracking-wider text-gray-400">Diperuntukkan</p>
        <p className="text-base font-medium text-gray-900 mt-0.5">{data.name || '-'}</p>
        <p className="text-xs text-gray-400 mt-1">{formatDateID(data.date)}</p>
        <p className="text-[10px] text-gray-300 mt-1">#{invoiceNumber}</p>
      </div>

      <div className="mb-5">
        {data.treatments.length === 0 ? (
          <p className="text-xs text-gray-400 italic text-center">Belum ada treatment</p>
        ) : (
          <ul className="space-y-3">
            {data.treatments.map((t, i) => (
              <li key={t.id} className="flex items-baseline justify-between gap-3">
                <span className="text-sm text-gray-700 flex items-baseline gap-2">
                  <span className="text-[10px] text-gray-300">{String(i + 1).padStart(2, '0')}</span>
                  {t.name || `Treatment ${i + 1}`}
                </span>
                <span className="flex-1 mx-2 border-b border-dotted border-gray-200" />
                <span className="text-sm text-gray-800 font-medium shrink-0">
                  {t.price > 0 ? formatIDR(t.price) : ''}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-baseline justify-between pt-4 border-t" style={{ borderColor: color.border }}>
        <span className="text-xs uppercase tracking-wider" style={{ color: color.accentText }}>
          Total
        </span>
        <span className="text-xl font-light" style={{ color: color.accentText }}>
          {formatIDR(data.total)}
        </span>
      </div>

      {data.notes && (
        <p className="text-xs text-gray-400 italic mt-4 text-center">{data.notes}</p>
      )}

      <SignatureBlock data={data} color={color} />

      <div className="text-center pt-5 mt-5">
        <p className="text-[10px] tracking-wider text-gray-400">
          {CLINIC_TAGLINE}
        </p>
        <p className="text-[10px] text-gray-300 mt-1">Terima kasih atas kepercayaan Anda</p>
      </div>
    </div>
  );
}
