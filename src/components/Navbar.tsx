import { Map, HelpCircle, PanelLeft, X } from 'lucide-react';

interface NavbarProps {
  themeMode: 'light' | 'dark';
  setThemeMode: (mode: 'light' | 'dark') => void;
  showStateBoundaries: boolean;
  setShowStateBoundaries: (show: boolean) => void;
  showCities: boolean;
  setShowCities: (show: boolean) => void;
  onOpenIntroModal: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export default function Navbar({
  themeMode,
  setThemeMode,
  showStateBoundaries,
  setShowStateBoundaries,
  showCities,
  setShowCities,
  onOpenIntroModal,
  sidebarOpen,
  onToggleSidebar,
}: NavbarProps) {
  const isDark = themeMode === 'dark';

  return (
    <header className={`w-full py-1.5 px-6 md:px-10 border-b flex flex-col md:flex-row md:items-center md:justify-between gap-4 transition-colors duration-350 relative z-30
      ${isDark ? 'bg-editorial-black border-white/10 text-white' : 'bg-white border-black/10 text-slate-900'}`}>
      
      {/* Brand logo & elegant typography */}
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleSidebar}
            className={`md:hidden p-1.5 rounded border flex items-center justify-center cursor-pointer transition-all hover:scale-105 active:scale-95
              ${isDark ? 'bg-white/5 border-white/10 text-gold-500 hover:bg-white/10' : 'bg-black/5 border-black/10 text-gold-600 hover:bg-black/10'}`}
            aria-label={sidebarOpen ? 'Close battles panel' : 'Open battles panel'}
            aria-expanded={sidebarOpen}
          >
            {sidebarOpen ? <X className="h-4 w-4" /> : <PanelLeft className="h-4 w-4" />}
          </button>
          <div className={`h-7 w-7 rounded flex items-center justify-center border transition-colors duration-300
            ${isDark ? 'bg-gold-500/10 border-gold-500/30 text-gold-500' : 'bg-gold-500/5 border-gold-500/20 text-gold-600'}`}>
            <Map className="h-4 w-4 animate-pulse" />
          </div>
          <h1 className="text-xl sm:text-2xl md:text-2xl tracking-tighter font-bold  leading-none">
            Chronicles of Bharat
          </h1>
        </div>
        <p className={`text-[9px] tracking-[0.25em]  font-sans font-semibold transition-colors duration-300
          ${isDark ? 'text-gold-500 opacity-90' : 'text-gold-600'}`}>
          Historical of Bharat
        </p>
      </div>

      {/* Control Actions & Layer Toggles Row */}
      <div className="flex flex-wrap items-center gap-3">
      
        {/* Theme Toggler Button in Editorial design pill style */}
        <div className={`flex border rounded p-1 transition-colors duration-300
          ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
          <button
            onClick={() => setThemeMode('dark')}
            className={`px-3 py-1 rounded text-[9px]  tracking-wider font-bold transition-all cursor-pointer
              ${isDark ? 'bg-white text-black shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Dark
          </button>
          <button
            onClick={() => setThemeMode('light')}
            className={`px-3 py-1 rounded text-[9px]  tracking-wider font-bold transition-all cursor-pointer
              ${!isDark ? 'bg-white text-black border border-black/5 shadow-sm' : 'text-slate-400 hover:text-white'}`}
          >
            Light
          </button>
        </div>

        {/* Info Guide overlay trigger */}
        <button
          onClick={onOpenIntroModal}
          className={`p-2 rounded border flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95
            ${isDark ? 'bg-white/5 border-white/10 text-gold-500 hover:bg-white/10' : 'bg-black/5 border-black/10 text-gold-600 hover:bg-black/10'}`}
          title="Battle Map Guide"
        >
          <HelpCircle className="h-3.5 w-3.5" />
        </button>
      </div>
    </header>
  );
}

