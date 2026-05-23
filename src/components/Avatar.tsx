/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { AvatarConfig } from '../types';

interface AvatarProps {
  config: AvatarConfig;
  className?: string;
  isHovered?: boolean;
}

export default function Avatar({ config, className = 'w-full h-full', isHovered = false }: AvatarProps) {
  // Configured colors
  const skinColor = '#FDE047'; // Neo-brutalist bright comic yellow skin or peach
  const hairColor = config.hairColor || '#1E293B';
  const jacketColor = config.jacketColor || '#F472B6'; // Pink
  const innerJacketColor = '#60A5FA'; // Light blue accent
  const glassesColor = config.glassesColor || '#000000';

  // Hair styling rendering
  const renderHair = () => {
    switch (config.hairType) {
      case 'bangs':
        return (
          <>
            {/* Back Hair */}
            <path d="M20,50 C15,30 30,12 50,12 C70,12 85,30 80,50 L84,55 L16,55 Z" fill={hairColor} />
            {/* Bangs */}
            <path d="M20,38 C30,22 42,28 50,22 C58,28 70,22 80,38 C75,25 25,25 20,38 Z" fill={hairColor} />
            {/* Side burns */}
            <path d="M20,38 L18,52 L24,46 Z" fill={hairColor} />
            <path d="M80,38 L82,52 L76,46 Z" fill={hairColor} />
          </>
        );
      case 'short-curly':
        return (
          <>
            <circle cx="28" cy="22" r="10" fill={hairColor} />
            <circle cx="50" cy="16" r="11" fill={hairColor} />
            <circle cx="72" cy="22" r="10" fill={hairColor} />
            <circle cx="22" cy="34" r="9" fill={hairColor} />
            <circle cx="78" cy="34" r="9" fill={hairColor} />
            <path d="M25,25 L75,25 L75,38 L25,38 Z" fill={hairColor} />
          </>
        );
      case 'beanie':
        return (
          <>
            {/* Under Hair */}
            <path d="M24,40 L76,40 L76,48 L24,48 Z" fill="#0F172A" />
            {/* Beanie Hat */}
            <path d="M25,40 C25,18 75,18 75,40 Z" fill="#EF4444" className="neo-border-sm" />
            <rect x="21" y="38" width="58" height="6" rx="3" fill="#BF1B1B" className="neo-border-sm" />
            {/* Beanie Bobble */}
            <circle cx="50" cy="18" r="6" fill="#FFFFFF" className="neo-border-sm" />
          </>
        );
      case 'classic':
      default:
        return (
          <>
            {/* Classic flat top/sides hair */}
            <path d="M20,40 C20,18 80,18 80,40 L82,46 L18,46 Z" fill={hairColor} />
            {/* Front locks */}
            <path d="M20,35 Q35,22 50,30 Q65,22 80,35 Q70,28 50,32 Q30,28 20,35" fill={hairColor} />
          </>
        );
    }
  };

  // Eyes rendering
  const renderEyes = () => {
    const eyeAnim = isHovered ? { scaleY: [1, 0.1, 1] } : {};
    
    switch (config.expression) {
      case 'wink':
        return (
          <>
            {/* Left standard eye */}
            <motion.ellipse
              cx="38"
              cy="48"
              rx="2.5"
              ry="4"
              fill="#000000"
              animate={eyeAnim}
              transition={{ repeat: Infinity, duration: 4, repeatDelay: 2 }}
            />
            {/* Right winking eye (arc) */}
            <motion.path
              d="M58,48 Q64,43 70,48"
              stroke="#000000"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          </>
        );
      case 'cool':
        return (
          <>
            {/* Halved/Cool eyes with eyelids */}
            <rect x="33" y="44" width="10" height="4" rx="1" fill="#000000" />
            <rect x="57" y="44" width="10" height="4" rx="1" fill="#000000" />
            {/* Cool shades eyebrows / glasses combo */}
            <path d="M31,43 L45,41" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M69,43 L55,41" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );
      case 'thinking':
        return (
          <>
            {/* Left eye looking up */}
            <circle cx="38" cy="46" r="3" fill="#000000" />
            {/* Right eye looking up */}
            <circle cx="62" cy="46" r="3" fill="#000000" />
            {/* Thinking eyebrows */}
            <path d="M32,41 Q38,36 44,40" stroke="#000000" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M56,40 Q62,43 68,36" stroke="#000000" strokeWidth="2" strokeLinecap="round" fill="none" />
          </>
        );
      case 'chill':
        return (
          <>
            {/* Chill sleepy eyes */}
            <path d="M32,48 Q38,51 44,48" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M56,48 Q62,51 68,48" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </>
        );
      case 'happy':
      default:
        return (
          <>
            {/* Big friendly round pupils */}
            <motion.circle
              cx="38"
              cy="48"
              r="3.5"
              fill="#000000"
              animate={eyeAnim}
              transition={{ repeat: Infinity, duration: 3, repeatDelay: 2.5 }}
            />
            <motion.circle
              cx="62"
              cy="48"
              r="3.5"
              fill="#000000"
              animate={eyeAnim}
              transition={{ repeat: Infinity, duration: 3, repeatDelay: 2.5 }}
            />
          </>
        );
    }
  };

  // Mouth rendering
  const renderMouth = () => {
    switch (config.expression) {
      case 'wink':
        return (
          <path d="M46,65 Q50,71 54,65" stroke="#000000" strokeWidth="3" strokeLinecap="round" fill="none" />
        );
      case 'cool':
        // Cool smirk
        return (
          <path d="M46,64 L56,62" stroke="#000000" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        );
      case 'thinking':
        // Wave/squiggle
        return (
          <path d="M45,64 Q50,60 55,64" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        );
      case 'chill':
        // Tiny line
        return (
          <path d="M48,64 L52,64" stroke="#000000" strokeWidth="3" strokeLinecap="round" fill="none" />
        );
      case 'happy':
      default:
        // Wide smiling mouth
        return (
          <path d="M44,62 Q50,72 56,62" stroke="#000000" strokeWidth="3" strokeLinecap="round" fill="none" />
        );
    }
  };

  return (
    <div className={`${className} relative overflow-hidden flex items-center justify-center`} style={{ backgroundColor: config.bgColor || '#FEF08A' }}>
      {/* Dynamic background particles for extra visual flair */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            className="absolute top-4 left-4 w-3 h-3 rounded-full bg-pink-400 opacity-60"
            animate={{ y: [-10, 10, -10], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-6 right-6 w-4 h-4 rounded-full bg-blue-300 opacity-60"
            animate={{ y: [8, -8, 8], scale: [1.1, 0.7, 1.1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
          <motion.div 
            className="absolute top-10 right-4 text-xs font-bold text-yellow-600 select-none"
            animate={{ rotate: [0, 15, -15, 0], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            ★
          </motion.div>
        </div>
      )}

      {/* SVG Canvas for Neo-brutalist Portrait */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full select-none"
        style={{ transformOrigin: 'bottom center' }}
      >
        {/* Shadow behind person for extra depths */}
        <path d="M20,85 C20,70 30,68 50,68 C70,68 80,70 80,85" fill="#E2E8F0" opacity="0.4" />

        {/* 1. HAIR BACK LAYER */}
        {renderHair()}

        {/* 2. HEAD & NECK */}
        {/* Neck */}
        <rect x="46" y="58" width="8" height="15" fill="#F87171" opacity="0.2" /> {/* neck shadow */}
        <rect x="46" y="60" width="8" height="12" fill="#FBCFE8" className="neo-border-sm" />

        {/* Face circle / oval */}
        <ellipse cx="50" cy="52" rx="22" ry="21" fill="#FBCFE8" className="neo-border-sm" />

        {/* 3. HAIR FRONT LOCKS FOR THE CHARACTER */}
        {config.hairType === 'bangs' && (
          <path d="M28,38 C32,28 42,32 50,28 C58,32 68,28 72,38 C65,33 35,33 28,38 Z" fill={hairColor} />
        )}

        {/* Cute blush cheeks (always included for that nostalgic cartoon vibe) */}
        <circle cx="34" cy="56" r="4" fill="#F43F5E" opacity="0.3" />
        <circle cx="66" cy="56" r="4" fill="#F43F5E" opacity="0.3" />

        {/* Star candy decorative cheeks on accessory selection */}
        {config.accessory === 'starcandy' && (
          <>
            <polygon points="32,54 33,52 35,53 34,55 35,57 33,56 32,58 31,56 29,57 30,55 29,53 31,54" fill="#FB923C" />
            <polygon points="68,54 69,52 71,53 70,55 71,57 69,56 68,58 67,56 65,57 66,55 65,53 67,54" fill="#FB923C" />
          </>
        )}

        {/* 4. EYES */}
        {renderEyes()}

        {/* 5. GLASSES (Iconic part of character) */}
        {config.hasGlasses && (
          <>
            {/* Left giant lens and round frames */}
            <circle cx="38" cy="48" r="10" stroke={glassesColor} strokeWidth="2.5" fill="none" />
            <circle cx="38" cy="48" r="9" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="2,3" fill="none" opacity="0.5" />
            
            {/* Right giant lens and round frames */}
            <circle cx="62" cy="48" r="10" stroke={glassesColor} strokeWidth="2.5" fill="none" />
            <circle cx="62" cy="48" r="9" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="2,3" fill="none" opacity="0.5" />

            {/* Bridge */}
            <path d="M48,48 L52,48" stroke={glassesColor} strokeWidth="2.5" strokeLinecap="round" />

            {/* Temples (sides of glasses) */}
            <path d="M20,48 L28,48" stroke={glassesColor} strokeWidth="2" strokeLinecap="round" />
            <path d="M72,48 L80,48" stroke={glassesColor} strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {/* 6. MOUTH */}
        {renderMouth()}

        {/* Nose (very small cute pixel/cartoon dot or line) */}
        <path d="M50,56 L50,58" stroke="#000000" strokeWidth="1.8" strokeLinecap="round" />

        {/* 7. CLOTHES / PUFFER JACKET (Exactly like 西门's jacket) */}
        {/* Base shoulder wrap */}
        <path
          d="M20,78 C12,78 12,87 12,95 L88,95 C88,87 88,78 80,78 Z"
          fill={jacketColor}
          className="neo-border-sm"
        />

        {/* Inner colored shirt / zipper line */}
        <path d="M44,78 L44,95 L56,95 L56,78 Z" fill={innerJacketColor} className="neo-border-sm" />
        <path d="M50,78 L50,95" stroke="#000" strokeWidth="1.5" strokeDasharray="3,3" />

        {/* High puffed collar */}
        <path
          d="M34,70 C34,66 38,64 43,64 L57,64 C62,64 66,66 66,70 L66,79 L34,79 Z"
          fill={jacketColor}
          className="neo-border-sm"
        />

        {/* Collar details/stripes */}
        <path d="M34,72 L66,72" stroke="#000" strokeWidth="1" opacity="0.3" />
        <path d="M43,64 L41,74" stroke="#000" strokeWidth="1" opacity="0.3" />
        <path d="M57,64 L59,74" stroke="#000" strokeWidth="1" opacity="0.3" />

        {/* Zipper Puller */}
        <rect x="48.5" y="75" width="3" height="5" rx="1" fill="#FEF08A" className="neo-border-sm" />

        {/* Over-ear Headphones accessory option */}
        {config.accessory === 'headphones' && (
          <>
            {/* Band over head */}
            <path d="M24,42 C24,20 76,20 76,42" fill="none" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
            {/* Left ear cup */}
            <rect x="20" y="38" width="6" height="12" rx="3" fill="#3B82F6" className="neo-border-sm animate-pulse" />
            <rect x="18" y="41" width="2" height="6" rx="1" fill="#1D4ED8" />
            {/* Right ear cup */}
            <rect x="74" y="38" width="6" height="12" rx="3" fill="#3B82F6" className="neo-border-sm animate-pulse" />
            <rect x="80" y="41" width="2" height="6" rx="1" fill="#1D4ED8" />
          </>
        )}
      </svg>
    </div>
  );
}
