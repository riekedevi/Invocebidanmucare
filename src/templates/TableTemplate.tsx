import type { InvoiceData, PastelColor } from '@/types';
import { formatIDR, formatDateID, CLINIC_NAME, CLINIC_TAGLINE } from '@/types';
import { LogoCircle, FooterNote, SignatureBlock } from './shared';

interface Props {
  data: InvoiceData;
  color: PastelColor;
  invoiceNumber: string;
}

export default function TableTemplate({ data, color, invoiceNumber }: Props) {
  return (
    <div className="bg-white p-6" style={{ width: '100%' }}>
      <div className="flex items-center gap-4 mb-5">
        <LogoCircle size={60} ring={color.accentSoft} />
        <div className="flex-1">
          <h1 className="text-xl font-bold tracking-tight" style={{ color: color.accentText }}>
            {CLINIC_NAME}
          </h1>
          <p className="text-xs" style={{ color: color.accentText, opacity: 0.75 }}>
            {CLINIC_TAGLINE}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wider text-gray-400">No.</p>
          <p className="text-xs font-semibold text-gray-700">{invoiceNumber}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5 text-sm">
        <div className="bg-gray-50 rounded-lg px-3 py-2">
          <p className="text-[10px] text-gray-400 uppercase">Klien</p>
          <p className="text-gray-800 font-medium truncate">{data.name || '-'}</p>
        </div>
        <div className="bg-gray-50 rounded-lg px-3 py-2">
          <p className="text-[10px] text-gray-400 uppercase">Tanggal</p>
          <p className="text-gray-800 font-medium">{formatDateID(data.date)}</p>
        </div>
      </div>

      <table className="w-full text-sm mb-2" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: color.accentSoft }}>
            <th className="text-left px-3 py-2 text-xs font-semibold" style={{ color: color.accentText }}>
              No
            </th>
            <th className="text-left px-3 py-2 text-xs font-semibold" style={{ color: color.accentText }}>
              Treatment
            </th>
            <th className="text-right px-3 py-2 text-xs font-semibold" style={{ color: color.accentText }}>
              Harga
            </th>
          </tr>
        </thead>
        <tbody>
          {data.treatments.length === 0 ? (
            <tr>
              <td colSpan={3} className="text-center text-xs text-gray-400 italic py-3">
                Belum ada treatment
              </td>
            </tr>
          ) : (
            data.treatments.map((t, i) => (
              <tr key={t.id} className="border-b" style={{ borderColor: '#F3F4F6' }}>
                <td className="px-3 py-2 text-gray-500">{i + 1}</td>
                <td className="px-3 py-2 text-gray-800">{t.name || `Treatment ${i + 1}`}</td>
                <td className="px-3 py-2 text-right text-gray-800 font-medium">
                  {t.price > 0 ? formatIDR(t.price) : '-'}
                </td>
              </tr>
            ))
          )}
        </tbody>
        <tfoot>
          <tr style={{ background: color.accentSoft }}>
            <td colSpan={2} className="px-3 py-2.5 text-right text-sm font-semibold" style={{ color: color.accentText }}>
              Total
            </td>
            <td className="px-3 py-2.5 text-right text-base font-bold" style={{ color: color.accentText }}>
              {formatIDR(data.total)}
            </td>
          </tr>
        </tfoot>
      </table>

      {data.notes && (
        <p className="text-xs text-gray-500 italic mt-3 mb-3">Catatan: {data.notes}</p>
      )}

      <SignatureBlock data={data} color={color} />

      <FooterNote color={color} />
    </div>
  );
}
