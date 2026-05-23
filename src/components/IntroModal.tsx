import { motion } from 'motion/react';
import { X, Sword, Compass, Lightbulb } from 'lucide-react';

interface IntroModalProps {
  onClose: () => void;
  themeMode: 'light' | 'dark';
}

export default function IntroModal({ onClose, themeMode }: IntroModalProps) {
  const isDark = themeMode === 'dark';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Translucent backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-xs transition-opacity" 
      />

      {/* Dialog Frame */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 10 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className={`w-full max-w-lg border relative z-10 overflow-hidden flex flex-col max-h-[90vh] rounded
          ${isDark ? 'bg-editorial-matte border-white/10 text-slate-100' : 'bg-white border-black/15 text-slate-900'}`}
      >
        
        {/* Header decoration banner */}
        <div className="p-6 pb-2 relative shrink-0 border-b border-dashed border-gold-500/20">
          <button
            onClick={onClose}
            className={`absolute top-4 right-4 p-1.5 rounded transition-all hover:scale-105 active:scale-95 cursor-pointer border
              ${isDark ? 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/15' : 'bg-black/5 border-black/15 text-slate-700 hover:bg-black/15'}`}
          >
            <X className="h-3.5 w-3.5" />
          </button>
          
          <div className="flex items-center gap-2 mb-1.5">
            <Sword className={`h-4 w-4 ${isDark ? 'text-gold-450' : 'text-gold-600'}`} />
            <span className={`text-md font-sans font-bold  tracking-widest
              ${isDark ? 'text-gold-450' : 'text-gold-600'}`}>Chronology Guide</span>
          </div>
          <h2 className=" font-bold text-2xl tracking-tight leading-tight  ">
            Chronicles of Bharat
          </h2>
          <p className={`text-xs mt-2    ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Welcome to the definitive subcontinental chronicle. For nearly a millennium, Indian kingdoms launched spectacular defensive and counter-offensive campaigns against wave after wave of invasive forces.
          </p>
        </div>

        {/* Content body with scrolls if small screen */}
        <div className="p-6 pt-4 space-y-5 overflow-y-auto text-xs  custom-scrollbar">
          
          <div className="space-y-3">
            <h3 className={`font-sans font-bold  tracking-wider text-md flex items-center gap-1.5 border-b pb-1
              ${isDark ? 'text-gold-450 border-white/10' : 'text-slate-500 border-black/10'}`}>
              <Compass className="h-3.5 w-3.5 text-gold-500" /> Elements & Historical Spheres
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className={`p-3.5 rounded border space-y-1
                ${isDark ? 'bg-black/40 border-white/5' : 'bg-neutral-50 border-black/5'}`}>
                <div className="flex items-center gap-1.5 font-bold  text-xs">
                  <span className="text-emerald-500 text-xs">🕌</span>
                  <span>Mughal Campaigns</span>
                </div>
                <p className={`leading-normal text-[11px] font-sans ${isDark ? 'text-slate-450' : 'text-slate-600'}`}>
                  Epic conflicts (1526–1704) against Timurid armies, detailing matchlock tactics and guerrilla resistances in Rajasthan, Assam and Maharashtra.
                </p>
              </div>

              <div className={`p-3.5 rounded border space-y-1
                ${isDark ? 'bg-black/40 border-white/5' : 'bg-neutral-50 border-black/5'}`}>
                <div className="flex items-center gap-1.5 font-bold  text-xs">
                  <span className="text-amber-500 text-xs">🏹</span>
                  <span>Turkic Incursions</span>
                </div>
                <p className={`leading-normal text-[11px] font-sans ${isDark ? 'text-slate-450' : 'text-slate-600'}`}>
                  Early medieval campaigns of Ghazni, Ghor, and Khilji Sultanate forces over the northern plains, sparking historic defense resistances.
                </p>
              </div>

              <div className={`p-3.5 rounded border space-y-1
                ${isDark ? 'bg-black/40 border-white/5' : 'bg-neutral-50 border-black/5'}`}>
                <div className="flex items-center gap-1.5 font-bold  text-xs">
                  <span className="text-rose-500 text-xs">🇬🇧</span>
                  <span>British Colonial Wars</span>
                </div>
                <p className={`leading-normal text-[11px] font-sans ${isDark ? 'text-slate-450' : 'text-slate-600'}`}>
                  The age of East India Company battles, tracking Mysore iron rocket tacticians, Sikh defensive alliances, and the rebellion of Rani Lakshmibai.
                </p>
              </div>

              <div className={`p-3.5 rounded border space-y-1
                ${isDark ? 'bg-black/40 border-white/5' : 'bg-neutral-50 border-black/5'}`}>
                <div className="flex items-center gap-1.5 font-bold  text-xs">
                  <span className="text-gold-500 text-xs">🛡️</span>
                  <span>Sovereign Borders</span>
                </div>
                <p className={`leading-normal text-[11px] font-sans ${isDark ? 'text-slate-450' : 'text-slate-600'}`}>
                  Toggle the dynamic boundary overlay to visualize individual state structures in harmony with our minimalist mapping theme.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className={`p-4 border-t flex items-center justify-end shrink-0
          ${isDark ? 'bg-black/40 border-white/10' : 'bg-neutral-50 border-black/10'}`}>
            <div className="p-4 text-xs text-center">
              {isDark ? <p className="text-slate-200">Developed by <a href="www.ihatereading.com" target="_blank" rel="noopener noreferrer" className="text-gold-450">iHateReading</a></p> : <p className="text-slate-600">Developed by <a href="www.ihatereading.com" target="_blank" rel="noopener noreferrer" className="text-gold-600">iHateReading</a></p>}
            </div>
          <button
            onClick={onClose}
            className="px-5 py-2 font-sans text-[9px]  tracking-wider font-bold bg-gold-450 hover:bg-gold-500 text-black rounded transition-all cursor-pointer shadow-sm"
          >
            Enter the Chronicle
          </button>
        </div>

      </motion.div>
    </div>
  );
}
