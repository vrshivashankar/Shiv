import { motion } from 'motion/react';

interface VisualizerProps {
  isPlaying: boolean;
  color?: string;
}

export const Visualizer = ({ isPlaying, color = '#FF4E00' }: VisualizerProps) => {
  const bars = Array.from({ length: 20 });

  return (
    <div className="flex items-end justify-center gap-1 h-12 w-full px-4 overflow-hidden">
      {bars.map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-current rounded-t-sm opacity-60"
          style={{ color }}
          animate={
            isPlaying
              ? {
                  height: [
                    `${Math.random() * 40 + 20}%`,
                    `${Math.random() * 80 + 20}%`,
                    `${Math.random() * 40 + 20}%`,
                  ],
                }
              : { height: '10%' }
          }
          transition={{
            duration: 0.5 + Math.random() * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};
