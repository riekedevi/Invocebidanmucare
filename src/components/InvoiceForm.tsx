import { Plus, Trash2, Calendar, User, Baby, FileText, ScrollText, Hash, PenLine } from 'lucide-react';
import type { InvoiceData, TreatmentItem } from '@/types';
import { generateId, formatIDR } from '@/types';

interface InvoiceFormProps {
  data: InvoiceData;
  onChange: (data: InvoiceData) => void;
  invoiceNumber: string;
  onInvoiceNumberChange: (n: string) => void;
}

export default function InvoiceForm({ data, onChange, invoiceNumber, onInvoiceNumberChange }: InvoiceFormProps) {
  const addTreatment = () => {
    const newItem: TreatmentItem = { id: generateId(), name: '', price: 0 };
    onChange({ ...data, treatments: [...data.treatments, newItem] });
  };

  const updateTreatment = (id: string, field: keyof TreatmentItem, value: string | number) => {
    onChange({
      ...data,
      treatments: data.treatments.map((t) =>
        t.id === id ? { ...t, [field]: value } : t
      ),
    });
  };

  const removeTreatment = (id: string) => {
    onChange({ ...data, treatments: data.treatments.filter((t) => t.id !== id) });
  };

  const computedTotal = data.treatments.reduce((sum, t) => sum + (Number(t.price) || 0), 0);
  const useComputed = data.treatments.some((t) => t.price > 0);

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <ScrollText className="w-4 h-4 text-gray-400" />
        Detail Invoice
      </h2>

      {/* Invoice number */}
      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-600 mb-1.5">Nomor Invoice</label>
        <div className="relative">
          <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={invoiceNumber}
            onChange={(e) => onInvoiceNumberChange(e.target.value)}
            placeholder="INV-0001"
            className="w-full pl-10 pr-3 py-2.5 text-sm font-mono bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 focus:bg-white transition"
          />
        </div>
      </div>

      {/* Name */}
      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-600 mb-1.5">Nama</label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={data.name}
            onChange={(e) => onChange({ ...data, name: e.target.value })}
            placeholder="Nama klien"
            className="w-full pl-10 pr-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 focus:bg-white transition"
          />
        </div>
      </div>

      {/* Date */}
      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-600 mb-1.5">Tanggal Treatment</label>
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="date"
            value={data.date}
            onChange={(e) => onChange({ ...data, date: e.target.value })}
            className="w-full pl-10 pr-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 focus:bg-white transition"
          />
        </div>
      </div>

      {/* Treatments */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-medium text-gray-600 flex items-center gap-1.5">
            <Baby className="w-3.5 h-3.5 text-gray-400" />
            Treatment yang Diambil
          </label>
          <button
            type="button"
            onClick={addTreatment}
            className="inline-flex items-center gap-1 text-xs text-rose-600 hover:text-rose-700 font-medium"
          >
            <Plus className="w-3.5 h-3.5" /> Tambah
          </button>
        </div>

        <div className="space-y-2">
          {data.treatments.length === 0 && (
            <p className="text-xs text-gray-400 italic py-2">
              Belum ada treatment. Klik "Tambah" untuk menambahkan.
            </p>
          )}
          {data.treatments.map((t, idx) => (
            <div key={t.id} className="flex items-start gap-2">
              <span className="text-[10px] text-gray-400 mt-3 w-4 shrink-0">{idx + 1}.</span>
              <input
                type="text"
                value={t.name}
                onChange={(e) => updateTreatment(t.id, 'name', e.target.value)}
                placeholder={`Treatment ${idx + 1}`}
                className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 focus:bg-white transition"
              />
              <div className="relative w-32 shrink-0">
                <input
                  type="number"
                  min={0}
                  value={t.price === 0 ? '' : t.price}
                  onChange={(e) => updateTreatment(t.id, 'price', Number(e.target.value))}
                  placeholder="Harga"
                  className="w-full px-2 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 focus:bg-white transition"
                />
              </div>
              <button
                type="button"
                onClick={() => removeTreatment(t.id)}
                className="text-gray-300 hover:text-rose-500 p-2 rounded-lg hover:bg-rose-50 transition"
                aria-label="Hapus treatment"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Total */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-medium text-gray-600">Total</label>
          {useComputed && (
            <button
              type="button"
              onClick={() => onChange({ ...data, total: computedTotal })}
              className="text-[10px] text-rose-600 hover:text-rose-700 font-medium"
            >
              Pakai total otomatis: {formatIDR(computedTotal)}
            </button>
          )}
        </div>
        <input
          type="number"
          min={0}
          value={data.total === 0 ? '' : data.total}
          onChange={(e) => onChange({ ...data, total: Number(e.target.value) })}
          placeholder="0"
          className="w-full px-3 py-2.5 text-sm font-semibold bg-rose-50/40 border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition"
        />
      </div>

      {/* Notes */}
      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-600 mb-1.5 flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-gray-400" />
          Catatan (opsional)
        </label>
        <textarea
          value={data.notes}
          onChange={(e) => onChange({ ...data, notes: e.target.value })}
          placeholder="Catatan tambahan untuk klien..."
          rows={2}
          className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 focus:bg-white transition resize-none"
        />
      </div>

      {/* Penanggung Jawab / Signature */}
      <div className="border-t border-dashed border-gray-200 pt-4">
        <h3 className="text-xs font-semibold text-gray-700 mb-3 flex items-center gap-1.5">
          <PenLine className="w-3.5 h-3.5 text-gray-400" />
          Penanggung Jawab (Tanda Tangan)
        </h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Nama</label>
            <input
              type="text"
              value={data.PICName}
              onChange={(e) => onChange({ ...data, PICName: e.target.value })}
              placeholder="Nama penanggung jawab"
              className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 focus:bg-white transition"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Jabatan</label>
            <input
              type="text"
              value={data.PICTitle}
              onChange={(e) => onChange({ ...data, PICTitle: e.target.value })}
              placeholder="Bidan Penanggung Jawab"
              className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 focus:bg-white transition"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
