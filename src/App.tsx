import { useState, useRef, useMemo, useEffect } from 'react';
import { LogOut, Sparkles } from 'lucide-react';
import type { InvoiceData, InvoiceTemplate, PastelColor } from '@/types';
import { PASTEL_COLORS, generateId, CLINIC_NAME } from '@/types';
import LoginScreen from '@/components/LoginScreen';
import InstallBanner from '@/components/InstallBanner';
import IOSInstallModal from '@/components/IOSInstallModal';
import InvoiceForm from '@/components/InvoiceForm';
import InvoicePreview from '@/components/InvoicePreview';
import TemplateSelector from '@/components/TemplateSelector';
import ColorPicker from '@/components/ColorPicker';
import ActionBar from '@/components/ActionBar';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import type { ExportContext } from '@/utils/exporters';

const INITIAL_DATA: InvoiceData = {
  name: '',
  date: new Date().toISOString().slice(0, 10),
  treatments: [{ id: generateId(), name: '', price: 0 }],
  total: 0,
  notes: '',
  PICName: '',
  PICTitle: 'Bidan Penanggung Jawab',
};

function generateInvoiceNumber(): string {
  const d = new Date();
  const yymm = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `INV-${yymm}-${rand}`;
}

function MainApp({ onLogout }: { onLogout: () => void }) {
  const [data, setData] = useState<InvoiceData>(INITIAL_DATA);
  const [template, setTemplate] = useState<InvoiceTemplate>('modern');
  const [color, setColor] = useState<PastelColor>(PASTEL_COLORS[0]);
  const [invoiceNumber, setInvoiceNumber] = useState(generateInvoiceNumber);
  const previewRef = useRef<HTMLDivElement>(null);

  const { bannerVisible, iosModalOpen, isIOS, triggerInstall, dismissBanner, closeIosModal } =
    usePWAInstall(true);

  const getExportContext = (): ExportContext | null => {
    if (!previewRef.current) return null;
    const safeName = (data.name || 'invoice').trim().replace(/\s+/g, '_').toLowerCase();
    return {
      element: previewRef.current,
      data,
      color,
      invoiceNumber,
      clientFileName: `invoice_${safeName}_${invoiceNumber}`,
    };
  };

  const clientFileName = useMemo(
    () => `invoice_${(data.name || 'invoice').trim().replace(/\s+/g, '_').toLowerCase()}_${invoiceNumber}`,
    [data.name, invoiceNumber]
  );

  return (
    <div className="min-h-screen bg-white">
      <InstallBanner
        visible={bannerVisible}
        isIOS={isIOS}
        onInstall={triggerInstall}
        onDismiss={dismissBanner}
      />
      <IOSInstallModal open={iosModalOpen} onClose={closeIosModal} />

      {/* Top bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-rose-100 shrink-0">
              <img src="/logo.jpeg" alt={CLINIC_NAME} className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-semibold text-gray-900 truncate">{CLINIC_NAME}</h1>
              <p className="text-[10px] text-gray-400 truncate">Invoice Builder</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-lg transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            Keluar
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] gap-6">
          {/* Preview column (left on desktop, first on mobile) */}
          <div className="order-1 lg:order-1">
            <div className="flex items-center gap-2 mb-3 text-xs text-gray-400">
              <Sparkles className="w-3.5 h-3.5" />
              Pratinjau Invoice
            </div>
            <div className="sticky top-20">
              <InvoicePreview
                ref={previewRef}
                data={data}
                template={template}
                color={color}
                invoiceNumber={invoiceNumber}
              />
            </div>
          </div>

          {/* Controls column (right on desktop, second on mobile) */}
          <div className="order-2 lg:order-2 space-y-4">
            <TemplateSelector selected={template} onChange={setTemplate} />
            <ColorPicker selected={color} onChange={setColor} />
            <InvoiceForm
              data={data}
              onChange={setData}
              invoiceNumber={invoiceNumber}
              onInvoiceNumberChange={setInvoiceNumber}
            />
            <ActionBar
              getExportContext={getExportContext}
              data={data}
              invoiceNumber={invoiceNumber}
            />
            <p className="text-[10px] text-gray-400 text-center">
              File: {clientFileName}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('mucare-authed') === 'yes') setAuthed(true);
  }, []);

  const handleLogin = () => {
    sessionStorage.setItem('mucare-authed', 'yes');
    setAuthed(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('mucare-authed');
    setAuthed(false);
  };

  if (!authed) return <LoginScreen onSuccess={handleLogin} />;
  return <MainApp onLogout={handleLogout} />;
}
