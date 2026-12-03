import React from 'react';
import { motion } from 'framer-motion';
import { MotionMood } from '../types';

export const KabariaLogo: React.FC<{
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}> = ({ inverted = false, size = 'md', onClick }) => {
  const heightClass =
    size === 'sm' ? 'h-8 sm:h-9' : size === 'lg' ? 'h-12 sm:h-14' : 'h-9 sm:h-11';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.04, rotate: [-0.5, 0.8, 0] }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.35 }}
      aria-label="Kabaria! Home"
      className="group inline-flex items-center text-left focus:outline-none cursor-pointer"
    >
      <img
        src={
          inverted
            ? `${import.meta.env.BASE_URL}images/kabaria-logo-light.png`
            : `${import.meta.env.BASE_URL}images/kabaria-logo.png`
        }
        alt="Kabaria!"
        className={`${heightClass} w-auto object-contain select-none`}
      />
    </motion.button>
  );
};

export const GoldenRings: React.FC<{ className?: string; stroke?: string }> = ({
  className = '',
  stroke = '#FDE588',
}) => (
  <svg
    viewBox="0 0 320 220"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <motion.ellipse
      cx="145"
      cy="102"
      rx="105"
      ry="78"
      transform="rotate(-14 145 102)"
      stroke={stroke}
      strokeWidth="1.6"
      strokeOpacity="0.55"
      animate={{ rotate: [-14, -10, -14] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.ellipse
      cx="178"
      cy="115"
      rx="98"
      ry="70"
      transform="rotate(11 178 115)"
      stroke={stroke}
      strokeWidth="1.2"
      strokeOpacity="0.4"
      animate={{ rotate: [11, 15, 11] }}
      transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
    />
    <ellipse
      cx="162"
      cy="94"
      rx="78"
      ry="62"
      transform="rotate(-4 162 94)"
      stroke={stroke}
      strokeWidth="1"
      strokeOpacity="0.28"
    />
  </svg>
);

export const SwirlDoodles: React.FC<{ className?: string; stroke?: string }> = ({
  className = '',
  stroke = '#64133D',
}) => (
  <svg
    viewBox="0 0 400 80"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M-10 64C22 64 46 28 32 16C18 4 6 24 22 40C40 58 84 62 118 48"
      stroke={stroke}
      strokeWidth="1.3"
      strokeOpacity="0.35"
      strokeLinecap="round"
    />
    <path
      d="M410 62C374 62 350 24 366 14C382 4 394 26 376 42C356 60 314 60 280 48"
      stroke={stroke}
      strokeWidth="1.3"
      strokeOpacity="0.35"
      strokeLinecap="round"
    />
  </svg>
);

export const SparkleStar: React.FC<{
  className?: string;
  color?: string;
  size?: number;
  delay?: number;
}> = ({ className = '', color = '#64133D', size = 22, delay = 0 }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    className={`pointer-events-none select-none ${className}`}
    animate={{
      scale: [1, 1.24, 1],
      rotate: [0, 14, 0],
      opacity: [0.82, 1, 0.82],
    }}
    transition={{
      duration: 3.2,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  >
    <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
  </motion.svg>
);

const PARTICLE_ITEMS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 94}%`,
  delay: (i % 6) * 0.45,
  duration: 3.6 + (i % 4) * 0.9,
  size: 8 + (i % 4) * 3,
  drift: (i % 2 === 0 ? 1 : -1) * (12 + (i % 3) * 8),
}));

export const ParticleStage: React.FC<{ mood: MotionMood; active?: boolean }> = ({
  mood,
  active = true,
}) => {
  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden="true">
      {PARTICLE_ITEMS.map((p) => {
        const colors =
          mood === 'confetti'
            ? ['#FDE588', '#F472B6', '#60A5FA', '#34D399', '#64133D']
            : mood === 'petals'
              ? ['#F9A8D4', '#FBCFE8', '#FDE588', '#F472B6']
              : ['#FDE588', '#FFF4C1', '#E8B4CC', '#F7CE46'];
        const color = colors[p.id % colors.length];

        return (
          <motion.div
            key={p.id}
            initial={{ y: -24, x: 0, opacity: 0, rotate: 0 }}
            animate={{
              y: ['0%', '460%'],
              x: [0, p.drift, -p.drift * 0.5, p.drift * 0.4],
              opacity: [0, 0.95, 0.9, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ left: p.left, top: '-12px' }}
            className="absolute"
          >
            {mood === 'sparkles' ? (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={color}>
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
              </svg>
            ) : mood === 'petals' ? (
              <div
                style={{
                  width: p.size,
                  height: p.size * 1.3,
                  backgroundColor: color,
                  borderRadius: '60% 40% 60% 40%',
                }}
                className="opacity-80 shadow-xs"
              />
            ) : (
              <div
                style={{
                  width: p.size * 0.85,
                  height: p.size * 0.55,
                  backgroundColor: color,
                  borderRadius: p.id % 3 === 0 ? '999px' : '2px',
                }}
                className="opacity-90"
              />
            )}
          </motion.div>
        );
      })}
    </div>
  );
};
