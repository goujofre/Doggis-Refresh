import { ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

export function CategoryFilter() {
  return (
    <div className="px-6 max-w-7xl mx-auto w-full">
      {/* Mobile: selector amarillo redondeado */}
      <div className="relative md:hidden">
        <select
          defaultValue={CATEGORIES[0]}
          className="w-full appearance-none px-6 py-3 pr-12 rounded-full font-bold text-sm bg-doggis-yellow border-2 border-doggis-yellow text-slate-800"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <ChevronDown
          size={20}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-800"
        />
      </div>

      {/* Desktop: botonera */}
      <div className="hidden md:flex gap-3 overflow-x-auto no-scrollbar w-full justify-center">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className="px-6 py-2 rounded-full font-bold text-sm whitespace-nowrap border-2 border-doggis-yellow bg-doggis-yellow text-slate-800 hover:border-doggis-red"
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
