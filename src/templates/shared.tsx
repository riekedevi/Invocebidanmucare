import { formatIDR, formatDateID, CLINIC_NAME, CLINIC_TAGLINE } from '@/types';
import type { InvoiceData, PastelColor } from '@/types';

interface TemplateProps {
  data: InvoiceData;
  color: PastelColor;
  invoiceNumber: string;
}

export function LogoCircle({ size = 64, ring }: { size?: number; ring?: string }) {
  return (
    <div
      className="rounded-full overflow-hidden shrink-0"
      style={{
        width: size,
        height: size,
        boxShadow: ring ? `0 0 0 3px ${ring}` : undefined,
      }}
    >
      <img src="/logo.jpeg" alt={CLINIC_NAME} className="w-full h-full object-cover" crossOrigin="anonymous" />
    </div>
  );
}

export function ClinicHeading({ color, subtitle }: { color: PastelColor; subtitle?: string }) {
  return (
    <div className="flex flex-col">
      <h1 className="text-xl font-bold tracking-tight" style={{ color: color.accentText }}>
        {CLINIC_NAME}
      </h1>
      <p className="text-xs mt-0.5" style={{ color: color.accentText, opacity: 0.8 }}>
        {subtitle ?? CLINIC_TAGLINE}
      </p>
    </div>
  );
}

export function TotalRow({ data, color }: TemplateProps & { data: InvoiceData; color: PastelColor }) {
  return (
    <div
      className="flex items-center justify-between px-4 py-3 rounded-xl"
      style={{ background: color.accentSoft }}
    >
      <span className="text-sm font-medium" style={{ color: color.accentText }}>
        Total
      </span>
      <span className="text-lg font-bold" style={{ color: color.accentText }}>
        {formatIDR(data.total)}
      </span>
    </div>
  );
}

export function TreatmentList({ data, color }: { data: InvoiceData; color: PastelColor }) {
  if (data.treatments.length === 0) {
    return <p className="text-xs text-gray-400 italic">Belum ada treatment</p>;
  }
  return (
    <ul className="space-y-2">
      {data.treatments.map((t, i) => (
        <li key={t.id} className="flex items-start justify-between gap-3 text-sm">
          <span className="flex items-start gap-2 text-gray-700">
            <span
              className="mt-0.5 w-5 h-5 rounded-full text-[10px] font-semibold flex items-center justify-center shrink-0"
              style={{ background: color.accentSoft, color: color.accentText }}
            >
              {i + 1}
            </span>
            <span>{t.name || `Treatment ${i + 1}`}</span>
          </span>
          {t.price > 0 && (
            <span className="text-gray-800 font-medium shrink-0">{formatIDR(t.price)}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function FooterNote({ color }: { color: PastelColor }) {
  return (
    <div className="text-center pt-4 border-t border-dashed" style={{ borderColor: color.border }}>
      <p className="text-xs" style={{ color: color.accentText }}>
        Terima kasih telah mempercayakan perawatan Anda kepada kami.
      </p>
      <p className="text-[10px] text-gray-400 mt-1">{CLINIC_NAME} · {CLINIC_TAGLINE}</p>
    </div>
  );
}

export function SignatureBlock({ data, color, label }: { data: InvoiceData; color: PastelColor; label?: string }) {
  const name = data.PICName.trim();
  const title = data.PICTitle.trim();
  return (
    <div className="flex justify-end pt-5">
      <div className="text-center" style={{ minWidth: 160 }}>
        <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">
          {label ?? 'Penanggung Jawab'}
        </p>
        {/* Signature line */}
        <div
          className="mx-auto mb-2 flex items-end justify-center"
          style={{ height: 56 }}
        >
          {name ? (
            <span
              className="text-lg italic font-semibold"
              style={{
                color: color.accentText,
                fontFamily: '"Segoe Script", "Brush Script MT", cursive',
                transform: 'rotate(-4deg)',
                display: 'inline-block',
              }}
            >
              {name}
            </span>
          ) : (
            <span className="text-[10px] text-gray-300 italic">ruang tanda tangan</span>
          )}
        </div>
        <div className="border-t mx-auto" style={{ borderColor: color.border, width: '100%' }} />
        <p className="text-xs font-semibold text-gray-800 mt-1.5">{name || '__________'}</p>
        {title && <p className="text-[10px] text-gray-500 mt-0.5">{title}</p>}
      </div>
    </div>
  );
}

export function MetaRow({ label, value, color }: { label: string; value: string; color: PastelColor }) {
  return (
    <div className="flex items-baseline gap-2 text-sm">
      <span className="text-gray-400 w-20 shrink-0">{label}</span>
      <span className="text-gray-800 font-medium">{value}</span>
    </div>
  );
}

export { formatIDR, formatDateID };
