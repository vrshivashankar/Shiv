import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward, Radio } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Station } from '../types';
import { Visualizer } from './Visualizer';
import { motion, AnimatePresence } from 'motion/react';

interface RadioPlayerProps {
  currentStation: Station;
  onNext: () => void;
  onPrev: () => void;
}

export const RadioPlayer = ({ currentStation, onNext, onPrev }: RadioPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;

    const audio = audioRef.current;

    const loadStream = () => {
      setIsLoading(true);
      if (currentStation.streamUrl.endsWith('.m3u8')) {
        if (Hls.isSupported()) {
          if (hlsRef.current) {
            hlsRef.current.destroy();
          }
          const hls = new Hls();
          hls.loadSource(currentStation.streamUrl);
          hls.attachMedia(audio);
          hlsRef.current = hls;
          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            if (isPlaying) audio.play().catch(console.error);
            setIsLoading(false);
          });
          hls.on(Hls.Events.ERROR, (_, data) => {
            if (data.fatal) {
              console.error('HLS fatal error:', data);
              setIsLoading(false);
            }
          });
        } else if (audio.canPlayType('application/vnd.apple.mpegurl')) {
          audio.src = currentStation.streamUrl;
          audio.addEventListener('loadedmetadata', () => {
            if (isPlaying) audio.play().catch(console.error);
            setIsLoading(false);
          });
        }
      } else {
        if (hlsRef.current) {
          hlsRef.current.destroy();
          hlsRef.current = null;
        }
        audio.src = currentStation.streamUrl;
        audio.addEventListener('canplay', () => {
          if (isPlaying) audio.play().catch(console.error);
          setIsLoading(false);
        });
      }
    };

    loadStream();

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, [currentStation, isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume / 100;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md mx-auto p-8 bg-[#151619] rounded-[2rem] shadow-2xl border border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div 
        className="absolute inset-0 opacity-10 blur-[100px] pointer-events-none transition-colors duration-1000"
        style={{ backgroundColor: currentStation.color }}
      />

      <div className="relative z-10 w-full flex flex-col items-center gap-6">
        {/* Station Info */}
        <div className="text-center space-y-2">
          <motion.div
            key={currentStation.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
              Now Playing
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight mt-1">
              {currentStation.name}
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <span 
                className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                style={{ backgroundColor: `${currentStation.color}20`, color: currentStation.color }}
              >
                {currentStation.type}
              </span>
              <span className="text-sm font-mono text-white/60">
                {currentStation.frequency}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Visualizer */}
        <div className="w-full py-4">
          <Visualizer isPlaying={isPlaying && !isLoading} color={currentStation.color} />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 w-full">
          <Button
            variant="ghost"
            size="icon"
            onClick={onPrev}
            className="text-white/60 hover:text-white hover:bg-white/5 rounded-full h-12 w-12"
          >
            <SkipBack className="h-6 w-6" />
          </Button>

          <Button
            onClick={togglePlay}
            disabled={isLoading}
            className="h-20 w-20 rounded-full shadow-lg transition-transform active:scale-95 flex items-center justify-center"
            style={{ 
              backgroundColor: currentStation.color,
              boxShadow: isPlaying ? `0 0 30px ${currentStation.color}40` : 'none'
            }}
          >
            {isLoading ? (
              <div className="h-8 w-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-10 w-10 text-white fill-white" />
            ) : (
              <Play className="h-10 w-10 text-white fill-white ml-1" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onNext}
            className="text-white/60 hover:text-white hover:bg-white/5 rounded-full h-12 w-12"
          >
            <SkipForward className="h-6 w-6" />
          </Button>
        </div>

        {/* Volume Control */}
        <div className="flex items-center gap-4 w-full px-4 mt-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMuted(!isMuted)}
            className="text-white/40 hover:text-white"
          >
            {isMuted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </Button>
          <Slider
            value={[isMuted ? 0 : volume]}
            max={100}
            step={1}
            onValueChange={(vals) => {
              setVolume(vals[0]);
              if (vals[0] > 0) setIsMuted(false);
            }}
            className="flex-1"
          />
        </div>

        <p className="text-[11px] text-white/30 font-mono text-center px-6 leading-relaxed">
          {currentStation.description}
        </p>
      </div>

      <audio ref={audioRef} crossOrigin="anonymous" />
    </div>
  );
};
