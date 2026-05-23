/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import BattleDetailPanel from './components/BattleDetailPanel';
import MapContainer from './components/MapContainer';
import IntroModal from './components/IntroModal';
import { BATTLES_DATA } from './data/battles';
import { Battle, FilterState } from './types';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  // Theme and visibility configurations
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('dark');
  const [showStateBoundaries, setShowStateBoundaries] = useState<boolean>(true);
  const [showCities, setShowCities] = useState<boolean>(true);
  const [showIntroModal, setShowIntroModal] = useState<boolean>(true);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  
  // High-lighted battle details selected by clicking marker or card
  const [selectedBattle, setSelectedBattle] = useState<Battle | null>(null);

  // Master filters state
  const [filters, setFilters] = useState<FilterState>({
    categories: {
      mughals: true,
      turks: true,
      britishers: true,
    },
    outcomes: {
      indian: true,
      invader: true,
      stalemate: true,
    },
    searchQuery: '',
    yearRange: [1000, 1900],
  });

  // Derived filtered battles list
  const filteredBattles = useMemo(() => {
    return BATTLES_DATA.filter((battle) => {
      // 1. Category check
      if (!filters.categories[battle.category]) return false;

      // 2. Outcome type check
      if (!filters.outcomes[battle.outcomeType]) return false;

      // 3. Year range check
      if (battle.year < filters.yearRange[0] || battle.year > filters.yearRange[1]) return false;

      // 4. Text query search
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = battle.name.toLowerCase().includes(query);
        const matchesLocation = battle.location.toLowerCase().includes(query);
        const matchesForces = battle.indianForces.toLowerCase().includes(query) || battle.invadingForces.toLowerCase().includes(query);
        const matchesSignificance = battle.historicalSignificance.toLowerCase().includes(query);
        const matchesFigures = battle.keyFigures.some(fig => 
          fig.name.toLowerCase().includes(query) || (fig.description && fig.description.toLowerCase().includes(query))
        );

        return matchesName || matchesLocation || matchesForces || matchesSignificance || matchesFigures;
      }

      return true;
    });
  }, [filters]);

  return (
    <div className={`w-screen h-screen flex flex-col overflow-hidden select-none transition-colors duration-300
      ${themeMode === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Upper Navigation Action Header */}
      <Navbar
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        showStateBoundaries={showStateBoundaries}
        setShowStateBoundaries={setShowStateBoundaries}
        showCities={showCities}
        setShowCities={setShowCities}
        onOpenIntroModal={() => setShowIntroModal(true)}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
      />

      {/* Main Board Area layout */}
      <div className="flex-1 flex relative overflow-hidden">
        
        {/* Mobile backdrop */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setSidebarOpen(false)}
              aria-hidden="true"
            />
          )}
        </AnimatePresence>

        {/* Left Side listing & controller dashboard */}
        <motion.div
          className={`absolute md:relative inset-y-0 left-0 z-50 md:z-30 w-[min(420px,88vw)] md:w-[420px] h-full shrink-0
            transition-transform duration-300 ease-out md:translate-x-0
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
        >
          <Sidebar
            battles={filteredBattles}
            selectedBattle={selectedBattle}
            onSelectBattle={(battle) => {
              setSelectedBattle(battle);
              setSidebarOpen(false);
            }}
            filters={filters}
            setFilters={setFilters}
            themeMode={themeMode}
            onClose={() => setSidebarOpen(false)}
          />
        </motion.div>

        {/* Right Side Map Canvas View (Forces full-viewport stretch) */}
        <main className="flex-1 h-full relative overflow-hidden bg-slate-900">
          <MapContainer
            battles={filteredBattles}
            selectedBattle={selectedBattle}
            onSelectBattle={setSelectedBattle}
            themeMode={themeMode}
            showStateBoundaries={showStateBoundaries}
            showCities={showCities}
          />
        </main>
      </div>

      <BattleDetailPanel
        battle={selectedBattle}
        onClose={() => setSelectedBattle(null)}
        themeMode={themeMode}
      />

      {/* Intro Onboarding Guide Slider Dialog */}
      <AnimatePresence>
        {showIntroModal && (
          <IntroModal
            themeMode={themeMode}
            onClose={() => setShowIntroModal(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

