import { Facebook, Instagram, Twitter } from 'lucide-react';

const SOCIALS = [
  { Icon: Facebook, label: 'Facebook' },
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Twitter, label: 'Twitter' }
];

export function Footer() {
  return (
    <footer className="mt-24 bg-doggis-cream border-t border-doggis-yellow/30 px-6 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6 text-sm font-bold opacity-60">
          <span>Doggis © 2026</span>
          <a
            href="#"
            className="hover:text-doggis-red underline decoration-transparent hover:decoration-doggis-red transition-all"
          >
            Términos
          </a>
          <a
            href="#"
            className="hover:text-doggis-red underline decoration-transparent hover:decoration-doggis-red transition-all"
          >
            Privacidad
          </a>
        </div>

        <div className="flex flex-col items-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">O pedir en:</p>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-pointer">
              <span className="font-extrabold text-green-600">Uber</span>
              <span className="font-light">Eats</span>
            </div>
            <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-pointer">
              <span className="font-extrabold text-red-600">Pedidos</span>
              <span className="text-red-500 italic">Ya</span>
            </div>
            <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-pointer">
              <span className="font-extrabold text-orange-600">Rappi</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-5">
          {SOCIALS.map(({ Icon, label }) => (
            <div
              key={label}
              aria-label={label}
              className="bg-black text-white p-2 rounded-full cursor-pointer hover:bg-doggis-red transition-colors"
            >
              <Icon size={20} />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
