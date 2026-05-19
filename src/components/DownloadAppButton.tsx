import { Smartphone } from 'lucide-react';

const BASE =
  'items-center gap-2 bg-black text-white rounded-full font-bold text-sm hover:bg-slate-800 transition-all';

/**
 * CTA "Descargar App". El layout (display, ancho, padding) se inyecta por
 * `className` para reutilizarlo tanto en el header como en el banner mobile.
 */
export function DownloadAppButton({ className = '' }: { className?: string }) {
  return (
    <button className={`${BASE} ${className}`}>
      Descargar App
      <Smartphone size={18} />
    </button>
  );
}
