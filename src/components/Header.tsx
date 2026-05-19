import { Menu, MapPin, User, ShoppingBag } from 'lucide-react';
import logo from '../../images/recursos/logo.webp';
import { DownloadAppButton } from './DownloadAppButton';

export function Header() {
  return (
    <header className="relative z-50 flex flex-col md:flex-row md:items-center px-6 py-6 md:py-10 max-w-7xl mx-auto w-full gap-4 md:gap-0">
      {/* Logo: mobile arriba centrado / desktop absoluto centrado */}
      <div className="flex justify-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
        <img src={logo} alt="Doggis Logo" className="w-[180px] h-auto md:w-80" />
      </div>

      {/* Controles: barra debajo del logo en mobile, full width en desktop */}
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-8">
          <button
            id="menu-btn"
            className="flex items-center gap-2 font-medium hover:text-doggis-red transition-colors"
          >
            <Menu size={24} />
            <span className="hidden md:inline">Menú</span>
          </button>
          <button
            id="locales-btn"
            className="flex items-center gap-2 font-medium hover:text-doggis-red transition-colors"
          >
            <MapPin size={24} />
            <span className="hidden md:inline">Locales</span>
          </button>
        </div>

        <div className="flex items-center gap-6">
          <DownloadAppButton className="hidden lg:flex px-5 py-2" />
          <button
            id="login-btn"
            className="flex items-center gap-2 font-medium hover:text-doggis-red transition-colors"
          >
            <span>Login</span>
            <User size={24} />
          </button>
          <div id="cart-container" className="relative group cursor-pointer">
            <ShoppingBag size={28} className="text-doggis-red group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 bg-doggis-red text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-doggis-cream">
              0
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
