import { useState } from 'react';
import { STATIONS } from './data/stations';
import { RadioPlayer } from './components/RadioPlayer';
import { StationList } from './components/StationList';
import { Station } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Radio, MapPin, Github, Smartphone } from 'lucide-react';

export default function App() {
  const [currentStation, setCurrentStation] = useState<Station>(STATIONS[0]);

  const handleNext = () => {
    const currentIndex = STATIONS.findIndex(s => s.id === currentStation.id);
    const nextIndex = (currentIndex + 1) % STATIONS.length;
    setCurrentStation(STATIONS[nextIndex]);
  };

  const handlePrev = () => {
    const currentIndex = STATIONS.findIndex(s => s.id === currentStation.id);
    const prevIndex = (currentIndex - 1 + STATIONS.length) % STATIONS.length;
    setCurrentStation(STATIONS[prevIndex]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="px-6 py-8 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
            <Radio className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Chennai Radio</h1>
            <div className="flex items-center gap-1.5 text-white/40 text-[10px] font-mono uppercase tracking-wider">
              <MapPin className="h-3 w-3" />
              Tamil Nadu, India
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a 
            href="#" 
            className="flex items-center gap-2 text-xs font-medium text-white/40 hover:text-white transition-colors px-4 py-2 rounded-full border border-white/5 hover:bg-white/5"
            onClick={(e) => {
              e.preventDefault();
              alert("To get the APK, use the 'Export to ZIP' or 'GitHub' option in the AI Studio settings menu!");
            }}
          >
            <Smartphone className="h-4 w-4" />
            Get Mobile App
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 pb-12 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-start">
        {/* Player Section */}
        <div className="flex flex-col items-center justify-center lg:min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStation.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <RadioPlayer 
                currentStation={currentStation} 
                onNext={handleNext}
                onPrev={handlePrev}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* List Section */}
        <div className="h-[600px] hidden lg:block">
          <StationList 
            stations={STATIONS} 
            currentStation={currentStation}
            onStationSelect={setCurrentStation}
          />
        </div>

        {/* Mobile List Section */}
        <div className="lg:hidden space-y-6">
          <div className="h-[500px]">
            <StationList 
              stations={STATIONS} 
              currentStation={currentStation}
              onStationSelect={setCurrentStation}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-4 text-white/20 text-[10px] font-mono uppercase tracking-widest">
          <p>© 2026 Chennai Radio App • All Rights Reserved</p>
          <div className="flex items-center gap-6">
            <span>Built with React & Tailwind</span>
            <span>Powered by AI Studio</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
