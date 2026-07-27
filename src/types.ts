export type InvoiceTemplate = 'simple' | 'table' | 'minimalist' | 'modern' | 'classic';

export interface TreatmentItem {
  id: string;
  name: string;
  price: number;
}

export interface InvoiceData {
  name: string;
  date: string;
  treatments: TreatmentItem[];
  total: number;
  notes: string;
  PICName: string;
  PICTitle: string;
}

export interface PastelColor {
  name: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  border: string;
}

export const PASTEL_COLORS: PastelColor[] = [
  {
    name: 'Rose',
    accent: '#F4A6B5',
    accentSoft: '#FCE4E9',
    accentText: '#9D5566',
    border: '#E68FA0',
  },
  {
    name: 'Mint',
    accent: '#A8D5BA',
    accentSoft: '#E0F2E7',
    accentText: '#4A7C63',
    border: '#7FBF9A',
  },
  {
    name: 'Sky',
    accent: '#A7C7E7',
    accentSoft: '#E3EEF8',
    accentText: '#3D6B96',
    border: '#82AED8',
  },
  {
    name: 'Lavender',
    accent: '#C9B6E4',
    accentSoft: '#EFE8F8',
    accentText: '#6B5391',
    border: '#AC93D4',
  },
  {
    name: 'Peach',
    accent: '#F5C7A9',
    accentSoft: '#FCEEE3',
    accentText: '#A86A3D',
    border: '#EFB088',
  },
  {
    name: 'Sage',
    accent: '#C5D6B0',
    accentSoft: '#EEF3E2',
    accentText: '#5E7A3D',
    border: '#A8C088',
  },
];

export const TEMPLATE_OPTIONS: { id: InvoiceTemplate; label: string; description: string }[] = [
  { id: 'simple', label: 'Simple', description: 'Ringkas & bersih' },
  { id: 'table', label: 'Table', description: 'Format tabel rapi' },
  { id: 'minimalist', label: 'Minimalist', description: 'Estetik minimum' },
  { id: 'modern', label: 'Modern', description: 'Aksen gradien lembut' },
  { id: 'classic', label: 'Classic', description: 'Gaya klasik elegan' },
];

export const CLINIC_NAME = 'BIDANMU CARE';
export const CLINIC_TAGLINE = 'Mom & Baby Care';
export const CLINIC_CONTACT = 'Terima kasih telah mempercayakan perawatan Anda kepada kami.';
export const APP_PASSWORD = 'bidanmucare26';

export function formatIDR(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value || 0);
}

export function formatDateID(dateStr: string): string {
  if (!dateStr) return '-';
  try {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return dateStr;
  }
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 9);
}
