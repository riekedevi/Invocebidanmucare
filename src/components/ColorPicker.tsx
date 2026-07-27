import { PASTEL_COLORS } from '@/types';
import type { PastelColor } from '@/types';
import { Check } from 'lucide-react';

interface ColorPickerProps {
  selected: PastelColor;
  onChange: (color: PastelColor) => void;
}

export default function ColorPicker({ selected, onChange }: ColorPickerProps) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
      <h3 className="text-xs font-semibold text-gray-700 mb-3">Warna Pastel</h3>
      <div className="grid grid-cols-6 gap-2">
        {PASTEL_COLORS.map((c) => {
          const isActive = c.name === selected.name;
          return (
            <button
              key={c.name}
              onClick={() => onChange(c)}
              className="relative aspect-square rounded-xl flex items-center justify-center transition active:scale-90"
              style={{
                background: c.accent,
                boxShadow: isActive
                  ? `0 0 0 2px #fff, 0 0 0 4px ${c.accentText}`
                  : 'none',
              }}
              title={c.name}
              aria-label={c.name}
            >
              {isActive && <Check className="w-4 h-4 text-white drop-shadow" />}
            </button>
          );
        })}
      </div>
      <p className="text-[10px] text-gray-400 mt-2 text-center">{selected.name}</p>
    </div>
  );
}
