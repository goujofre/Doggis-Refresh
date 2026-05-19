import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Send } from 'lucide-react';
import arrowImg from '../../images/recursos/arrow.svg';
import { COMBOS, type Combo } from '../data/catalog';
import { useIsMobile } from '../hooks/useMediaQuery';

const COUNT = COMBOS.length;
const AUTOPLAY_MS = 4000;

/** Slide central (activo): nombre, precio, imagen grande y CTA. */
function ActiveCard({ combo }: { combo: Combo }) {
  return (
    <div className="relative w-full h-full">
      {/* Nombre */}
      <div className="absolute top-4 left-5 z-20 w-full">
        <h3 className="text-base md:text-lg font-black text-slate-800 leading-tight w-[60%] block">
          {combo.name}
        </h3>
      </div>

      {/* Burbuja de precio + flecha */}
      <div className="absolute top-3 right-3 z-20 flex items-center">
        <img src={arrowImg} alt="" className="w-9 h-auto mr-1 hidden sm:block" />
        <div
          className="relative bg-doggis-red text-white font-black text-sm md:text-base px-3 py-2 shadow-2xl"
          style={{ borderRadius: '49% 51% 47% 53% / 56% 49% 51% 44%' }}
        >
          {combo.price}
          <span
            className="absolute -bottom-1.5 left-4 w-3.5 h-3.5 bg-doggis-red"
            style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
          />
        </div>
      </div>

      {/* Imagen del producto */}
      <div className="absolute inset-x-0  bottom-0 flex items-end justify-center h-full pt-[15%] pb-[5%]">
        <img
          src={combo.image}
          alt={combo.name}
          className="max-h-full w-auto object-contain drop-shadow-2xl"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* PIDE AHORA */}
      <button className="absolute left-1/2 -translate-x-1/2 -bottom-4 z-40 bg-white border-2 border-slate-800 rounded-full px-4 py-1.5 font-black text-[11px] md:text-xs flex items-center gap-2 hover:bg-slate-800 hover:text-white transition-all group whitespace-nowrap">
        PIDE AHORA
        <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </button>
    </div>
  );
}

/** Slide lateral (no activo): solo imagen, clickeable para enfocarlo. */
function SideCard({ combo, onClick }: { combo: Combo; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="w-full h-full flex items-center justify-center cursor-pointer"
    >
      <img
        src={combo.image}
        alt={combo.name}
        className="max-w-[88%] max-h-[88%] object-contain drop-shadow-xl"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

export function ProductCarousel() {
  const [index, setIndex] = useState(0);
  const isMobile = useIsMobile();

  const next = () => setIndex((i) => (i + 1) % COUNT);
  const prev = () => setIndex((i) => (i - 1 + COUNT) % COUNT);

  // Autoplay: avanza un slide cada 4s. Depende de `index` para que el
  // temporizador se reinicie cuando el usuario navega manualmente.
  useEffect(() => {
    const id = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [index]);

  // Owl-center: slides contiguos. El "pitch" en vw separa cada slide.
  // En desktop ±2 cae justo en el borde del viewport (mitad cortada).
  const pitch = isMobile ? 50 : 25;
  const range = isMobile ? [-1, 0, 1] : [-2, -1, 0, 1, 2];
  const navOffset = isMobile ? 43 : 18;

  return (
    <div className="relative left-1/2 -translate-x-1/2 w-screen overflow-x-hidden select-none h-[480px] md:h-[520px]">
      {range.map((offset) => {
        const idx = ((index + offset) % COUNT + COUNT) % COUNT;
        const combo = COMBOS[idx];
        const isCenter = offset === 0;
        const abs = Math.abs(offset);
        const opacity = isCenter ? 1 : 0.8;
        const scale = isCenter ? (isMobile ? 1.25 : 1.5) : 1;

        return (
          <div
            key={idx}
            className="absolute top-1/2 left-1/2"
            style={{
              transform: `translate(-50%, -50%) translateX(${offset * pitch}vw) scale(${scale})`,
              opacity,
              zIndex: isCenter ? 30 : abs === 1 ? 20 : 10,
              transition: 'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.5s ease'
            }}
          >
            <div
              className={`relative h-[240px] md:h-[270px] rounded-[1.75rem] bg-[#fce796] shadow-xl ${
                isCenter
                  ? 'w-[62vw] md:w-[21vw] max-w-[380px] border-4 border-white'
                  : 'w-[52vw] md:w-[17vw] max-w-[320px]'
              }`}
            >
              {isCenter ? (
                <ActiveCard combo={combo} />
              ) : (
                <SideCard combo={combo} onClick={() => setIndex(idx)} />
              )}
            </div>
          </div>
        );
      })}

      {/* Navegación: pegadas al lado del slide activo */}
      <button
        onClick={prev}
        aria-label="Anterior"
        style={{ transform: `translate(-50%, -50%) translateX(-${navOffset}vw)` }}
        className="absolute left-1/2 top-1/2 z-40 bg-white p-3 rounded-full shadow-lg hover:bg-doggis-yellow transition-colors"
      >
        <ChevronLeft size={32} />
      </button>
      <button
        onClick={next}
        aria-label="Siguiente"
        style={{ transform: `translate(-50%, -50%) translateX(${navOffset}vw)` }}
        className="absolute left-1/2 top-1/2 z-40 bg-white p-3 rounded-full shadow-lg hover:bg-doggis-yellow transition-colors"
      >
        <ChevronRight size={32} />
      </button>
    </div>
  );
}
