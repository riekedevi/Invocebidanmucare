import { X, Share, PlusSquare } from 'lucide-react';

interface IOSInstallModalProps {
  open: boolean;
  onClose: () => void;
}

export default function IOSInstallModal({ open, onClose }: IOSInstallModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm px-4 animate-[fadeIn_0.2s_ease-out]">
      <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl animate-[slideUp_0.3s_ease-out]">
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-rose-100">
              <img src="/logo.jpeg" alt="MuCare" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-gray-900">Pasang di iPhone/iPad</h3>
              <p className="text-xs text-gray-500">iOS butuh langkah manual</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ol className="space-y-4">
          <li className="flex gap-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold shrink-0">
              1
            </span>
            <div className="flex-1">
              <p className="text-sm text-gray-800 font-medium">Buka menu Share</p>
              <p className="text-xs text-gray-500 mt-0.5">
                Ketuk ikon Share di bawah address bar Safari.
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-rose-600 bg-rose-50 px-2.5 py-1.5 rounded-lg">
                <Share className="w-3.5 h-3.5" />
                Ikon Share
              </div>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold shrink-0">
              2
            </span>
            <div className="flex-1">
              <p className="text-sm text-gray-800 font-medium">Pilih "Tambah ke Layar Utama"</p>
              <p className="text-xs text-gray-500 mt-0.5">
                Scroll ke bawah lalu ketuk opsi tersebut.
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-rose-600 bg-rose-50 px-2.5 py-1.5 rounded-lg">
                <PlusSquare className="w-3.5 h-3.5" />
                Tambah ke Layar Utama
              </div>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold shrink-0">
              3
            </span>
            <div className="flex-1">
              <p className="text-sm text-gray-800 font-medium">Konfirmasi & selesai</p>
              <p className="text-xs text-gray-500 mt-0.5">Ketuk "Tambah" — ikon MuCare muncul di layar.</p>
            </div>
          </li>
        </ol>

        <button
          onClick={onClose}
          className="mt-6 w-full bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium py-3 rounded-xl transition active:scale-[0.98]"
        >
          Mengerti
        </button>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp {
          from { transform: translateY(24px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
