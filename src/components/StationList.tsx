import { Station } from '../types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Radio, Music, RadioTower } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StationListProps {
  stations: Station[];
  currentStation: Station;
  onStationSelect: (station: Station) => void;
}

export const StationList = ({ stations, currentStation, onStationSelect }: StationListProps) => {
  return (
    <div className="flex flex-col h-full bg-[#1A1B1E] rounded-3xl border border-white/5 overflow-hidden">
      <div className="p-6 border-bottom border-white/5 bg-white/2">
        <h3 className="text-sm font-bold text-white/80 uppercase tracking-widest flex items-center gap-2">
          <RadioTower className="h-4 w-4 text-white/40" />
          Chennai Stations
        </h3>
      </div>
      
      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-2">
          {stations.map((station) => {
            const isActive = currentStation.id === station.id;
            return (
              <button
                key={station.id}
                onClick={() => onStationSelect(station)}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group text-left",
                  isActive 
                    ? "bg-white/10 shadow-inner" 
                    : "hover:bg-white/5"
                )}
              >
                <div 
                  className={cn(
                    "h-12 w-12 rounded-xl flex items-center justify-center transition-transform duration-500",
                    isActive ? "scale-110 shadow-lg" : "group-hover:scale-105"
                  )}
                  style={{ 
                    backgroundColor: isActive ? station.color : `${station.color}15`,
                    color: isActive ? '#fff' : station.color
                  }}
                >
                  {station.type === 'FM' ? <Radio className="h-6 w-6" /> : <Music className="h-6 w-6" />}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className={cn(
                      "font-semibold truncate transition-colors",
                      isActive ? "text-white" : "text-white/70 group-hover:text-white/90"
                    )}>
                      {station.name}
                    </h4>
                    <span className="text-[10px] font-mono text-white/30 whitespace-nowrap">
                      {station.frequency}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge 
                      variant="outline" 
                      className={cn(
                        "text-[9px] px-1.5 py-0 border-white/10",
                        isActive ? "text-white/80" : "text-white/40"
                      )}
                    >
                      {station.type}
                    </Badge>
                    <p className="text-[10px] text-white/30 truncate">
                      {station.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};
