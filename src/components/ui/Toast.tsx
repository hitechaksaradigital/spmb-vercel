import { useEffect } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export default function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-4 right-4 z-50 animate-slideIn">
      <div
        className={`flex items-center gap-3 rounded-xl px-5 py-4 shadow-2xl backdrop-blur-sm ${
          type === 'success'
            ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
            : 'bg-red-50 border border-red-200 text-red-800'
        }`}
        style={{ maxWidth: '420px' }}
      >
        {type === 'success' ? (
          <CheckCircle className="h-5 w-5 flex-shrink-0 text-emerald-500" />
        ) : (
          <XCircle className="h-5 w-5 flex-shrink-0 text-red-500" />
        )}
        <p className="text-sm font-medium">{message}</p>
        <button onClick={onClose} className="ml-2 flex-shrink-0 rounded-full p-1 hover:bg-black/5 transition-colors">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
