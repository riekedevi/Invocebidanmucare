import { Download, X, Share } from 'lucide-react';

interface InstallBannerProps {
  visible: boolean;
  isIOS: boolean;
  onInstall: () => void;
  onDismiss: () => void;
}

export default function InstallBanner({ visible, isIOS, onInstall, onDismiss }: InstallBannerProps) {
  if (!visible) return null;

  return (
    <div className="fixed top-0 inset-x-0 z-40 px-3 pt-3 animate-[slideDown_0.4s_ease-out]">
      <div className="mx-auto max-w-3xl bg-white border border-gray-100 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] px-4 py-3 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-rose-100 shrink-0">
          <img src="/logo.jpeg" alt="MuCare" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate">Pasang aplikasi di perangkat</p>
          <p className="text-xs text-gray-500 truncate">
            Akses lebih cepat & bisa dipakai offline
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onInstall}
            className="inline-flex items-center gap-1.5 bg-gray-900 hover:bg-gray-800 text-white text-xs font-medium px-3.5 py-2 rounded-lg transition active:scale-95"
          >
            {isIOS ? <Share className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
            Install Sekarang
          </button>
          <button
            onClick={onDismiss}
            className="text-gray-400 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-100 transition"
            aria-label="Nanti"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="mx-auto max-w-3xl mt-1 px-1">
        <span className="text-[10px] text-gray-400">Tutup untuk menunda · Nanti</span>
      </div>

      <style>{`
        @keyframes slideDown {
          from { transform: translateY(-120%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
