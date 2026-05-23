import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  MapPin,
  ShieldCheck,
  X,
  BookOpen,
  ChevronRight,
  Users,
  Flag,
  Clock,
  Award,
} from 'lucide-react';
import { Battle } from '../types';

interface BattleDetailPanelProps {
  battle: Battle | null;
  onClose: () => void;
  themeMode: 'light' | 'dark';
}

export default function BattleDetailPanel({ battle, onClose, themeMode }: BattleDetailPanelProps) {
  const isDark = themeMode === 'dark';

  return (
    <AnimatePresence>
      {battle && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 z-[60] md:bg-transparent md:pointer-events-none"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className={`fixed top-0 right-0 w-full sm:w-96 md:w-[min(420px,28vw)] h-full z-[70] flex flex-col shadow-2xl overflow-hidden
              ${isDark ? 'bg-[#0a0a0a] text-slate-200 border-l border-white/10' : 'bg-white text-slate-900 border-l border-black/10'}`}
          >
            <div className={`px-5 py-4.5 flex items-center justify-between border-b shrink-0
              ${isDark ? 'bg-[#0f0f0f] border-white/10' : 'bg-[#faf9f6] border-black/10'}`}>
              <div className="flex items-center gap-2 text-[10px] font-sans tracking-wider font-bold">
                <Sparkles className="h-3.5 w-3.5 text-gold-500 animate-pulse" />
                <span className={`${isDark ? 'text-gold-450' : 'text-gold-600'}`}>Historical Record</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className={`p-1.5 rounded transition-all hover:scale-105 active:scale-95 cursor-pointer border
                  ${isDark ? 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/15' : 'bg-black/5 border-black/15 text-slate-700 hover:bg-black/15'}`}
                aria-label="Close battle details"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              <div className="space-y-2 pb-4 border-b border-dashed border-gold-500/20">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 text-[9px] font-bold font-sans rounded tracking-wider border
                    ${battle.category === 'mughals' ? 'bg-emerald-500/15 border-emerald-500 text-emerald-400' :
                      battle.category === 'turks' ? 'bg-amber-500/15 border-amber-500 text-amber-505' :
                      'bg-rose-500/15 border-rose-500 text-rose-500'}`}>
                    {battle.category} campaign
                  </span>
                  <span className={`font-sans text-xs font-black ml-auto border p-1 rounded ${isDark ? 'text-gold-450 border-gold-500/20 bg-white/[0.02]' : 'text-gold-600 border-gold-600/25 bg-black/[0.02]'}`}>
                    {battle.year} AD
                  </span>
                </div>
                <h2 className={` font-bold text-2xl leading-snug tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {battle.name}
                </h2>
                <div className="flex items-center gap-2 text-xs opacity-75">
                  <MapPin className="h-3.5 w-3.5 text-gold-500 shrink-0" />
                  <span className="">{battle.location}</span>
                </div>
              </div>

              <div className={`p-4 border rounded relative overflow-hidden flex gap-3
                ${battle.outcomeType === 'indian'
                  ? 'bg-sky-500/5 border-sky-500/30 text-sky-400 dark:text-sky-305'
                  : battle.outcomeType === 'invader'
                  ? 'bg-red-500/5 border-rose-950/40 text-rose-400'
                  : 'bg-white/5 border-white/10 text-slate-300'}`}>
                <div className="flex items-center justify-center shrink-0">
                  <Award className="h-5 w-5 text-gold-500" />
                </div>
                <div className="space-y-1 text-xs">
                  <h4 className="font-sans font-bold tracking-wider text-md opacity-75">Dossier Verdict</h4>
                  <p className=" font-medium ">{battle.outcome}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className={`font-sans font-bold tracking-wider text-md flex items-center gap-1.5
                  ${isDark ? 'text-gold-450' : 'text-slate-500'}`}>
                  <BookOpen className="h-3.5 w-3.5 text-gold-500" /> Narrative Chronology
                </h4>
                <p className={` text-xs  indent-4 text-justify
                  ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
                  {battle.description}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className={`font-sans font-bold tracking-wider text-md flex items-center gap-1.5
                  ${isDark ? 'text-gold-450' : 'text-slate-500'}`}>
                  <Users className="h-3.5 w-3.5 text-gold-500" /> Opposing Factions
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className={`p-3.5 rounded border flex flex-col gap-1
                    ${isDark ? 'bg-[#0d0d0d] border-white/5' : 'bg-[#faf9f6] border-black/5'}`}>
                    <span className="text-[9px] font-sans font-bold text-sky-500 tracking-widest">🇮🇳 Subcontinental Defender</span>
                    <span className="text-xs  font-medium ">{battle.indianForces}</span>
                  </div>
                  <div className={`p-3.5 rounded border flex flex-col gap-1
                    ${isDark ? 'bg-[#0d0d0d] border-white/5' : 'bg-[#faf9f6] border-black/5'}`}>
                    <span className="text-[9px] font-sans font-bold text-rose-400 tracking-widest">🛡️ Invader / Colonial aggressor</span>
                    <span className="text-xs  font-medium ">{battle.invadingForces}</span>
                  </div>
                </div>
              </div>

              <div className={`p-4 border rounded space-y-2
                ${isDark ? 'bg-white/[0.01] border-white/5 text-slate-350' : 'bg-[#faf9f6] border-black/[0.05] text-slate-850'}`}>
                <h4 className="font-sans font-bold tracking-wider text-md text-gold-500 flex items-center gap-1.5">
                  <Flag className="h-3.5 w-3.5" /> Historical Significance & Subcontinental Legacy
                </h4>
                <p className=" text-[12.5px]  indent-4 text-justify">
                  {battle.historicalSignificance}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className={`font-sans font-bold tracking-wider text-md flex items-center gap-1.5
                  ${isDark ? 'text-gold-450' : 'text-slate-500'}`}>
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-500" /> Notable Generals & Sovereign Figures
                </h4>
                <div className="space-y-2.5">
                  {battle.keyFigures.map((fig, i) => (
                    <div key={i} className={`p-3.5 border rounded space-y-1.5
                      ${isDark ? 'bg-[#0d0d0d] border-white/5' : 'bg-white border-black/[0.06]'}`}>
                      <div className="flex items-center gap-1.5">
                        <span className=" font-bold text-xs underline decoration-gold-500/40 underline-offset-3">{fig.name}</span>
                        <span className={`text-md font-sans tracking-wider font-extrabold px-2 py-0.5 rounded border ml-auto
                          ${fig.role === 'indian'
                            ? 'bg-sky-550/15 text-sky-400 border-sky-800/40'
                            : 'bg-rose-550/15 text-rose-450 border-rose-800/40'}`}>
                          {fig.role === 'indian' ? 'Subcontinental Sovereignty' : 'Expeditionary Force'}
                        </span>
                      </div>
                      {fig.description && (
                        <p className={`text-[11px]  opacity-85 ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
                          {fig.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h4 className={`font-sans font-bold tracking-wider text-md flex items-center gap-1.5
                  ${isDark ? 'text-gold-450' : 'text-slate-500'}`}>
                  <Clock className="h-3.5 w-3.5 text-gold-500" /> Tactics & Arms Technology
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {battle.weaponsUsed.map((weapon, idx) => (
                    <span key={idx} className={`px-2.5 py-1 rounded border font-sans text-[9px] tracking-wider font-semibold
                      ${isDark ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-black/5 border-black/10 text-slate-800'}`}>
                      ⚔️ {weapon}
                    </span>
                  ))}
                </div>
              </div>

              {battle.monumentName && (
                <div className="space-y-1 bg-gold-500/[0.03] p-3 text-xs border border-gold-500/10 rounded">
                  <h4 className="font-sans font-bold tracking-wider text-md text-gold-500">
                    📍 Modern Commemoration Site [Sthal]
                  </h4>
                  <p className=" text-[11.5px] font-medium leading-normal">
                    {battle.monumentName}
                  </p>
                </div>
              )}

              <div className="space-y-2 border-t pt-4 border-dashed border-gold-500/20">
                <h4 className={`font-sans font-bold tracking-wider text-md
                  ${isDark ? 'text-gold-450' : 'text-slate-500'}`}>
                  Strategic Aftermath & Treatise
                </h4>
                <p className={` text-[12.5px]  text-justify
                  ${isDark ? 'text-slate-350' : 'text-slate-750'}`}>
                  {battle.aftermath}
                </p>
              </div>

              {battle.readMoreUrl && (
                <a
                  href={battle.readMoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 p-3 font-sans text-[9px] tracking-wider font-bold bg-gold-450 hover:bg-gold-500 text-black rounded transition-all shadow-sm cursor-pointer hover:shadow-md"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Dossier Source Context</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
