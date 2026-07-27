import { TEMPLATE_OPTIONS } from '@/types';
import type { InvoiceTemplate } from '@/types';

interface TemplateSelectorProps {
  selected: InvoiceTemplate;
  onChange: (t: InvoiceTemplate) => void;
}

export default function TemplateSelector({ selected, onChange }: TemplateSelectorProps) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
      <h3 className="text-xs font-semibold text-gray-700 mb-3">Template Invoice</h3>
      <div className="grid grid-cols-5 gap-1.5">
        {TEMPLATE_OPTIONS.map((t) => {
          const isActive = t.id === selected;
          return (
            <button
              key={t.id}
              onClick={() => onChange(t.id)}
              className={`flex flex-col items-center gap-1 py-2.5 rounded-xl text-[10px] font-medium transition active:scale-95 ${
                isActive
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
              title={t.description}
            >
              <span className="text-[11px]">{t.label}</span>
            </button>
          );
        })}
      </div>
      <p className="text-[10px] text-gray-400 mt-2 text-center">
        {TEMPLATE_OPTIONS.find((t) => t.id === selected)?.description}
      </p>
    </div>
  );
}
