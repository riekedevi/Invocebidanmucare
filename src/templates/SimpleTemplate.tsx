import type { InvoiceData, PastelColor } from '@/types';
import { formatIDR, formatDateID, CLINIC_NAME, CLINIC_TAGLINE } from '@/types';
import { LogoCircle, TreatmentList, FooterNote, SignatureBlock } from './shared';

interface Props {
  data: InvoiceData;
  color: PastelColor;
  invoiceNumber: string;
}

export default function SimpleTemplate({ data, color, invoiceNumber }: Props) {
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
          <p className="text-[10px] uppercase tracking-wider text-gray-400">No. Invoice</p>
          <p className="text-xs font-semibold text-gray-700">{invoiceNumber}</p>
        </div>
      </div>

      <div className="space-y-1.5 mb-5">
        <div className="flex items-baseline gap-2 text-sm">
          <span className="text-gray-400 w-24 shrink-0">Nama</span>
          <span className="text-gray-800 font-semibold">{data.name || '-'}</span>
        </div>
        <div className="flex items-baseline gap-2 text-sm">
          <span className="text-gray-400 w-24 shrink-0">Tanggal</span>
          <span className="text-gray-800 font-medium">{formatDateID(data.date)}</span>
        </div>
      </div>

      <div className="mb-5">
        <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">Treatment</p>
        <TreatmentList data={data} color={color} />
      </div>

      <div
        className="flex items-center justify-between px-4 py-3 rounded-xl mb-4"
        style={{ background: color.accentSoft }}
      >
        <span className="text-sm font-medium" style={{ color: color.accentText }}>Total</span>
        <span className="text-lg font-bold" style={{ color: color.accentText }}>
          {formatIDR(data.total)}
        </span>
      </div>

      {data.notes && (
        <p className="text-xs text-gray-500 italic mb-4">Catatan: {data.notes}</p>
      )}

      <SignatureBlock data={data} color={color} />

      <FooterNote color={color} />
    </div>
  );
}
