import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  X, 
  SlidersHorizontal,
  Info
} from 'lucide-react';
import { Battle, BattleCategory, FilterState } from '../types';

interface SidebarProps {
  battles: Battle[];
  selectedBattle: Battle | null;
  onSelectBattle: (battle: Battle | null) => void;
  filters: FilterState;
  setFilters: (filters: FilterState | ((prev: FilterState) => FilterState)) => void;
  themeMode: 'light' | 'dark';
  onClose?: () => void;
}

export default function Sidebar({
  battles,
  selectedBattle,
  onSelectBattle,
  filters,
  setFilters,
  themeMode,
  onClose,
}: SidebarProps) {
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);
  const isDark = themeMode === 'dark';

  // Calculate quick stats of the currently filtered items
  const stats = useMemo(() => {
    let mughalCount = 0;
    let turkCount = 0;
    let britishCount = 0;
    let indianVictories = 0;

    battles.forEach(b => {
      if (b.category === 'mughals') mughalCount++;
      if (b.category === 'turks') turkCount++;
      if (b.category === 'britishers') britishCount++;
      if (b.outcomeType === 'indian') indianVictories++;
    });

    return {
      total: battles.length,
      mughalCount,
      turkCount,
      britishCount,
      indianVictories,
      winRate: battles.length > 0 ? Math.round((indianVictories / battles.length) * 100) : 0
    };
  }, [battles]);

  // Handle individual filter updates
  const handleCategoryToggle = (cat: BattleCategory) => {
    setFilters((prev) => ({
      ...prev,
      categories: {
        ...prev.categories,
        [cat]: !prev.categories[cat]
      }
    }));
  };

  const handleOutcomeToggle = (type: 'indian' | 'invader' | 'stalemate') => {
    setFilters((prev) => ({
      ...prev,
      outcomes: {
        ...prev.outcomes,
        [type]: !prev.outcomes[type]
      }
    }));
  };

  const resetFilters = () => {
    setFilters({
      categories: { mughals: true, turks: true, britishers: true },
      outcomes: { indian: true, invader: true, stalemate: true },
      searchQuery: '',
      yearRange: [1000, 1900]
    });
  };

  return (
    <div className={`w-full h-full flex flex-col border-r relative z-30 transition-colors duration-350 shadow-xl md:shadow-none
      ${isDark ? 'bg-[#0f0f0f] border-white/10 text-slate-100' : 'bg-[#faf9f6]/95 border-black/10 text-slate-900'}`}>
    
      {/* 🔍 Search & Filter Toggle Row */}
      <div className={`p-4 border-b flex flex-col gap-3
        ${isDark ? 'bg-[#0d0d0d] border-white/10' : 'bg-white border-black/5'}`}>
        <div className="flex items-center gap-2">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className={`md:hidden p-2 rounded border flex items-center justify-center shrink-0 cursor-pointer transition-all hover:scale-105 active:scale-95
                ${isDark ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10' : 'bg-black/5 border-black/10 text-slate-700 hover:bg-black/10'}`}
              aria-label="Close battles panel"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <div className="relative flex-1">
            <Search className={`absolute left-3 top-2.5 h-3.5 w-3.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
            <input
              type="text"
              placeholder="Filter by battle, region or commander..."
              value={filters.searchQuery}
              onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
              className={`w-full pl-9 pr-4 py-2 text-xs rounded border focus:outline-none focus:border-gold-500 transition-all font-sans font-medium
                ${isDark ? 'bg-white/5 border-white/10 text-slate-100 placeholder-slate-500' : 'bg-black/5 border-black/10 text-slate-950 placeholder-slate-500'}`}
            />
          </div>
          <button
            onClick={() => setShowFiltersPanel(!showFiltersPanel)}
            className={`p-2 rounded border flex items-center justify-center transition-all cursor-pointer hover:scale-102 active:scale-98
              ${showFiltersPanel 
                ? 'bg-gold-500 border-gold-600 text-black' 
                : isDark ? 'bg-white/5 border-white/10 text-slate-350 hover:bg-white/10' : 'bg-black/5 border-black/10 text-slate-700 hover:bg-black/10'}`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* ⚙️ Expandable Filter Settings Drawer */}
        <AnimatePresence>
          {showFiltersPanel && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden flex flex-col gap-3 pt-2 text-xs border-t border-white/5"
            >
              {/* Category Filter Pills */}
              <div>
                <span className={`block font-bold mb-1.5  tracking-wider text-md font-sans
                  ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>By Faction</span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => handleCategoryToggle('mughals')}
                    className={`px-2.5 py-1 rounded border text-[10px]  font-sans tracking-wider font-semibold transition-all cursor-pointer
                      ${filters.categories.mughals 
                        ? 'bg-emerald-500/15 border-emerald-500 text-emerald-400' 
                        : isDark ? 'bg-white/5 border-white/5 text-slate-500' : 'bg-black/5 border-black/5 text-slate-400'}`}
                  >
                    🕌 Mughals
                  </button>
                  <button
                    onClick={() => handleCategoryToggle('turks')}
                    className={`px-2.5 py-1 rounded border text-[10px]  font-sans tracking-wider font-semibold transition-all cursor-pointer
                      ${filters.categories.turks 
                        ? 'bg-amber-500/15 border-amber-500 text-amber-505 dark:text-amber-400' 
                        : isDark ? 'bg-white/5 border-white/5 text-slate-500' : 'bg-black/5 border-black/5 text-slate-400'}`}
                  >
                    🏹 Turks
                  </button>
                  <button
                    onClick={() => handleCategoryToggle('britishers')}
                    className={`px-2.5 py-1 rounded border text-[10px]  font-sans tracking-wider font-semibold transition-all cursor-pointer
                      ${filters.categories.britishers 
                        ? 'bg-rose-500/15 border-rose-500 text-rose-550 dark:text-rose-400' 
                        : isDark ? 'bg-white/5 border-white/5 text-slate-500' : 'bg-black/5 border-black/5 text-slate-400'}`}
                  >
                    🇬🇧 Britishers
                  </button>
                </div>
              </div>

              {/* Outcome Filter Pills */}
              <div>
                <span className={`block font-bold mb-1.5  tracking-wider text-md font-sans
                  ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>By Outcome</span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => handleOutcomeToggle('indian')}
                    className={`px-2.5 py-1 rounded border text-[10px]  font-sans tracking-wider font-semibold transition-all cursor-pointer
                      ${filters.outcomes.indian 
                        ? 'bg-sky-550/15 border-sky-500 text-sky-600 dark:text-sky-400' 
                        : isDark ? 'bg-white/5 border-white/5 text-slate-500' : 'bg-black/5 border-black/5 text-slate-400'}`}
                  >
                    🏆 Defender Wins
                  </button>
                  <button
                    onClick={() => handleOutcomeToggle('invader')}
                    className={`px-2.5 py-1 rounded border text-[10px]  font-sans tracking-wider font-semibold transition-all cursor-pointer
                      ${filters.outcomes.invader 
                        ? 'bg-[#ef4444]/15 border-[#ef4444] text-[#ef4444]' 
                        : isDark ? 'bg-white/5 border-white/5 text-slate-500' : 'bg-black/5 border-black/5 text-slate-400'}`}
                  >
                    💀 Invader Wins
                  </button>
                  <button
                    onClick={() => handleOutcomeToggle('stalemate')}
                    className={`px-2.5 py-1 rounded border text-[10px]  font-sans tracking-wider font-semibold transition-all cursor-pointer
                      ${filters.outcomes.stalemate 
                        ? 'bg-slate-500/15 border-slate-500 text-slate-400' 
                        : isDark ? 'bg-white/5 border-white/5 text-slate-500' : 'bg-black/5 border-black/5 text-slate-400'}`}
                  >
                    🤝 Stalemate
                  </button>
                </div>
              </div>

              {/* Timeline Year Range scrubber */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className={`font-bold  tracking-wider text-md font-sans
                    ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Timeline</span>
                  <span className={`font-sans text-[10px] font-bold ${isDark ? 'text-gold-450' : 'text-gold-600'}`}>
                    1000 — {filters.yearRange[1]} AD
                  </span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="1900"
                  value={filters.yearRange[1]}
                  onChange={(e) => setFilters((prev) => ({ ...prev, yearRange: [prev.yearRange[0], parseInt(e.target.value)] }))}
                  className="w-full h-1 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-gold-500"
                />
              </div>

              {/* Reset Controls Button */}
              <button
                onClick={resetFilters}
                className={`text-[9px]  font-sans tracking-wider text-right font-bold underline cursor-pointer mt-1 self-end
                  ${isDark ? 'text-gold-450 hover:text-white' : 'text-gold-600 hover:text-black'}`}
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* 📜 Scrollable Master Battles list */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2.5 custom-scrollbar">
        {battles.length === 0 ? (
          <div className="py-16 px-6 text-center text-slate-500 flex flex-col items-center gap-3">
            <Info className="h-6 w-6 text-gold-500 mb-1" />
            <p className="text-xs   text-slate-400">No conflict matches found.</p>
            <p className="text-[10px]  font-sans tracking-wider">Expand your timeframe or search parameters.</p>
            <button
              onClick={resetFilters}
              className="mt-3 px-3 py-1.5 border border-gold-500/30 font-sans text-[9px]  tracking-wider bg-gold-500 text-black font-extrabold rounded hover:bg-gold-600 transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          battles.map((battle) => {
            const isSelected = selectedBattle?.id === battle.id;
            
            // Faction styling
            let tagColor = '';
            let tagPrefix = '';
            if (battle.category === 'mughals') {
              tagColor = isDark ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-emerald-50/50 border-emerald-500/20 text-emerald-700';
              tagPrefix = '🕌 Mughal';
            } else if (battle.category === 'turks') {
              tagColor = isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-amber-50/55 border-amber-550/20 text-amber-700';
              tagPrefix = '🏹 Turk';
            } else {
              tagColor = isDark ? 'bg-rose-500/10 border-rose-500/30 text-rose-405' : 'bg-rose-50/55 border-rose-500/20 text-rose-800';
              tagPrefix = '🇬🇧 British';
            }

            // Outcome custom tag
            let outcomeStyle = '';
            let outcomeText = '';
            if (battle.outcomeType === 'indian') {
              outcomeStyle = isDark ? 'border-sky-500/30 text-sky-400 bg-sky-500/5' : 'border-sky-600/20 text-sky-700 bg-sky-550/5';
              outcomeText = 'Defender Win';
            } else if (battle.outcomeType === 'invader') {
              outcomeStyle = isDark ? 'border-[#ef4444]/30 text-[#ef4444] bg-[#ef4444]/5' : 'border-[#ef4444]/20 text-red-700 bg-[#ef4444]/5';
              outcomeText = 'Invader Win';
            } else {
              outcomeStyle = isDark ? 'border-white/10 text-slate-400 bg-white/5' : 'border-black/5 text-slate-600 bg-neutral-100';
              outcomeText = 'Stalemate';
            }

            return (
              <div
                key={battle.id}
                onClick={() => onSelectBattle(battle)}
                className={`px-4 py-2 font-sans rounded transition-all duration-200 cursor-pointer select-none relative group
                  ${isSelected
                    ? isDark 
                      ? 'bg-white/5 shadow-lg' 
                      : 'bg-white border-gold-600 shadow-md ring-1 ring-gold-500'
                    : isDark 
                      ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.06] hover:border-gold-500/30' 
                      : 'bg-white border-black/[0.07] hover:bg-[#faf9f6] hover:border-gold-600/30'}`}
              >
                {/* Visual marker line */}
                <div className={`absolute top-0 left-0 w-1 h-full transition-all duration-300
                  ${battle.category === 'mughals' ? 'bg-emerald-500' : battle.category === 'turks' ? 'bg-amber-500' : 'bg-rose-500'}
                  ${isSelected ? 'scale-y-110' : 'scale-y-100'}`} 
                />

                <div className="pl-3 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-xs leading-snug tracking-tight">
                      {battle.name}
                    </h3>
                    <span className={`text-xs font-bold leading-none shrink-0 border-b border-dashed border-gold-500/50 pb-0.5 ${isDark ? 'text-gold-450' : 'text-gold-650'}`}>
                      {battle.year} AD
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] opacity-75">
                    <MapPin className="h-3 w-3 text-gold-500" />
                    <span className="truncate">{battle.location}</span>
                  </div>

                  {/* Battle metadata badges */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className={`px-2 py-0.5 text-xs tracking-wider font-bold rounded border ${tagColor}`}>
                      {tagPrefix}
                    </span>
                    <span className={`px-2 py-0.5 text-xs tracking-wider font-bold rounded border ${outcomeStyle}`}>
                      {outcomeText}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
