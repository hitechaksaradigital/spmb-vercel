import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ text = 'Memuat...' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className="h-10 w-10 animate-spin text-primary-600" />
      <p className="mt-3 text-sm text-slate-500">{text}</p>
    </div>
  );
}
