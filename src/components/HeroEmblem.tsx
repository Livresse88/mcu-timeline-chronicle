import React from 'react';
import { HeroEmblemType } from '../types/mcu';

interface HeroEmblemProps {
  type: HeroEmblemType;
  color?: string;
  size?: number;
  className?: string;
}

export const HeroEmblem: React.FC<HeroEmblemProps> = ({
  type,
  color = '#C9A24D',
  size = 44,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" stroke={color} strokeOpacity="0.28" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="26" fill={color} fillOpacity="0.06" />

      {type === 'arc-reactor' && (
        <>
          <circle cx="32" cy="32" r="17" stroke={color} strokeWidth="2" />
          <polygon points="32,19 44,39 20,39" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.18" />
          <circle cx="32" cy="33" r="5" fill={color} />
          <path d="M32 11V16M32 48V53M11 32H16M48 32H53M17 17L21 21M43 43L47 47M47 17L43 21M21 43L17 47" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}

      {type === 'vibranium-shield' && (
        <>
          <circle cx="32" cy="32" r="20" stroke={color} strokeWidth="2.2" />
          <circle cx="32" cy="32" r="14" stroke={color} strokeWidth="1.6" strokeOpacity="0.7" />
          <circle cx="32" cy="32" r="8.5" stroke={color} strokeWidth="1.4" fill={color} fillOpacity="0.16" />
          <polygon
            points="32,24.5 34.1,29.5 39.5,29.9 35.3,33.4 36.6,38.7 32,35.8 27.4,38.7 28.7,33.4 24.5,29.9 29.9,29.5"
            fill={color}
          />
        </>
      )}

      {type === 'mjolnir-storm' && (
        <>
          <rect x="17" y="16" width="30" height="15" rx="2" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.16" />
          <path d="M23 16V31M41 16V31" stroke={color} strokeWidth="1.4" strokeOpacity="0.7" />
          <path d="M32 31V49" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <path d="M28 49H36" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M35 10L29 21H35L30 29" stroke="#F4EFE6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {type === 'black-widow' && (
        <>
          <polygon points="21,16 43,16 32,32" fill={color} fillOpacity="0.85" />
          <polygon points="32,32 43,48 21,48" fill={color} fillOpacity="0.85" />
          <circle cx="32" cy="32" r="21" stroke={color} strokeOpacity="0.55" strokeWidth="1.4" />
        </>
      )}

      {type === 'gamma-fist' && (
        <>
          <polygon points="32,12 49,22 49,42 32,52 15,42 15,22" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.12" />
          <path d="M24 27H40V39C40 42 37 44 32 44C27 44 24 42 24 39V27Z" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.25" />
          <path d="M28 21V27M32 19V27M36 21V27" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {type === 'sanctum-seal' && (
        <>
          <circle cx="32" cy="32" r="19" stroke={color} strokeWidth="1.8" />
          <rect x="20" y="20" width="24" height="24" stroke={color} strokeWidth="1.4" transform="rotate(45 32 32)" fill={color} fillOpacity="0.1" />
          <path d="M16 32C21 24 43 24 48 32C43 40 21 40 16 32Z" stroke={color} strokeWidth="1.8" />
          <circle cx="32" cy="32" r="4.5" fill={color} />
        </>
      )}

      {type === 'spider-crest' && (
        <>
          <ellipse cx="32" cy="36" rx="6" ry="9" fill={color} fillOpacity="0.85" />
          <circle cx="32" cy="24" r="4.2" fill={color} />
          <path d="M28 26L17 17M26 31L14 27M26 36L15 41M28 41L19 50" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M36 26L47 17M38 31L50 27M38 36L49 41M36 41L45 50" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}

      {type === 'scarlet-crown' && (
        <>
          <path
            d="M15 41L21 21L28 31L32 15L36 31L43 21L49 41L39 36L32 45L25 36L15 41Z"
            stroke={color}
            strokeWidth="1.8"
            fill={color}
            fillOpacity="0.22"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="33" r="3" fill={color} />
        </>
      )}

      {type === 'loki-horns' && (
        <>
          <path d="M26 42C19 36 16 25 22 14C22 22 25 29 32 31C39 29 42 22 42 14C48 25 45 36 38 42" stroke={color} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M23 42H41L37 49H27L23 42Z" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.2" />
          <circle cx="32" cy="38" r="2.6" fill="#C9A24D" />
        </>
      )}

      {type === 'infinity-gauntlet' && (
        <>
          <polygon points="32,12 48,22 44,48 20,48 16,22" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.14" />
          <circle cx="23" cy="26" r="2.6" fill="#3B82F6" />
          <circle cx="29" cy="23" r="2.6" fill="#A855F7" />
          <circle cx="35" cy="23" r="2.6" fill="#EF4444" />
          <circle cx="41" cy="26" r="2.6" fill="#F97316" />
          <circle cx="25" cy="36" r="2.6" fill="#22C55E" />
          <circle cx="34" cy="34" r="3.4" fill="#FACC15" />
        </>
      )}

      {type === 'panther-claw' && (
        <>
          <path d="M20 18L26 46M32 14L32 50M44 18L38 46" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M18 39C23 43 41 43 46 39" stroke="#C9A24D" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}

      {type === 'star-lord' && (
        <>
          <polygon points="32,14 45,25 41,46 32,51 23,46 19,25" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.14" />
          <circle cx="26" cy="29" r="3.2" fill="#D91E2A" />
          <circle cx="38" cy="29" r="3.2" fill="#D91E2A" />
          <path d="M25 39H39M28 43H36" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}

      {type === 'captain-star' && (
        <>
          <polygon
            points="32,11 36.2,24.8 50,24.8 39,33.2 43.2,47 32,38.6 20.8,47 25,33.2 14,24.8 27.8,24.8"
            stroke={color}
            strokeWidth="1.8"
            fill={color}
            fillOpacity="0.24"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="31" r="4" fill="#F4EFE6" />
        </>
      )}

      {type === 'hawkeye-arrow' && (
        <>
          <circle cx="32" cy="32" r="17" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M17 47L45 19" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="48,16 37,18 46,27" fill={color} />
          <path d="M16 42L21 43L22 48" stroke="#C9A24D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {type === 'vision-gem' && (
        <>
          <polygon points="32,12 45,32 32,52 19,32" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.18" />
          <polygon points="32,20 39,32 32,44 25,32" fill={color} />
          <path d="M14 32H21M43 32H50" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}

      {type === 'war-machine' && (
        <>
          <rect x="18" y="18" width="28" height="28" rx="3" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.14" />
          <circle cx="32" cy="32" r="8" stroke="#D91E2A" strokeWidth="2" />
          <circle cx="32" cy="32" r="3" fill="#D91E2A" />
          <path d="M14 24H18M46 24H50M14 40H18M46 40H50" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {type === 'falcon-wings' && (
        <>
          <path d="M32 45L14 23L22 25L32 36L42 25L50 23L32 45Z" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.2" strokeLinejoin="round" />
          <path d="M32 15L35 24H29L32 15Z" fill="#D91E2A" />
          <circle cx="32" cy="31" r="4" stroke="#F4EFE6" strokeWidth="1.4" />
        </>
      )}

      {type === 'winter-star' && (
        <>
          <circle cx="32" cy="32" r="19" stroke={color} strokeWidth="1.8" />
          <polygon
            points="32,16 36.2,26.6 47.5,27.2 38.6,34.4 41.6,45.5 32,39.2 22.4,45.5 25.4,34.4 16.5,27.2 27.8,26.6"
            fill="#D91E2A"
            stroke={color}
            strokeWidth="1.4"
          />
        </>
      )}

      {type === 'ant-helmet' && (
        <>
          <path d="M20 26C20 19 25 15 32 15C39 15 44 19 44 26V39C44 45 38 49 32 49C26 49 20 45 20 39V26Z" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.14" />
          <path d="M23 28H30L28 33H23V28ZM41 28H34L36 33H41V28Z" fill={color} />
          <path d="M25 16L19 11M39 16L45 11" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}

      {type === 'wasp-wings' && (
        <>
          <path d="M32 30L14 19C14 27 19 33 27 34L32 30ZM32 30L50 19C50 27 45 33 37 34L32 30Z" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.22" />
          <path d="M32 22V48" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M26 38H38M28 43H36" stroke="#F4EFE6" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}

      {type === 'ten-rings' && (
        <>
          <circle cx="32" cy="32" r="18" stroke={color} strokeWidth="1.6" strokeDasharray="6 4" />
          <circle cx="32" cy="32" r="11" stroke="#C9A24D" strokeWidth="2" fill={color} fillOpacity="0.14" />
          <circle cx="32" cy="14" r="2.6" fill="#C9A24D" />
          <circle cx="32" cy="50" r="2.6" fill="#C9A24D" />
          <circle cx="14" cy="32" r="2.6" fill="#C9A24D" />
          <circle cx="50" cy="32" r="2.6" fill="#C9A24D" />
          <circle cx="32" cy="32" r="3.5" fill={color} />
        </>
      )}

      {type === 'rocket-gear' && (
        <>
          <circle cx="32" cy="32" r="14" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.14" />
          <circle cx="32" cy="32" r="6" stroke="#F4EFE6" strokeWidth="1.6" />
          <path d="M32 12V18M32 46V52M12 32H18M46 32H52M18 18L22 22M42 42L46 46M46 18L42 22M22 42L18 46" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {type === 'groot-leaf' && (
        <>
          <path d="M32 14C42 18 47 28 43 40C39 47 32 50 32 50C32 50 25 47 21 40C17 28 22 18 32 14Z" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.2" />
          <path d="M32 18V49M32 28L40 24M32 35L24 31M32 41L39 38" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}

      {type === 'gamora-blade' && (
        <>
          <path d="M18 46L44 16L48 20L22 50L18 46Z" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.22" />
          <path d="M24 34L30 40" stroke="#C9A24D" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="44" cy="20" r="2.4" fill="#F4EFE6" />
        </>
      )}

      {type === 'nebula-cyber' && (
        <>
          <polygon points="32,14 47,23 47,41 32,50 17,41 17,23" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.14" />
          <path d="M32 14V50M32 26L46 26M32 38L46 38" stroke={color} strokeWidth="1.6" />
          <circle cx="25" cy="32" r="3.2" fill="#D91E2A" />
        </>
      )}

      {type === 'ms-bolt' && (
        <>
          <polygon points="36,12 20,34 31,34 27,52 45,28 34,28" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.28" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="21" stroke={color} strokeOpacity="0.4" strokeWidth="1.3" strokeDasharray="4 4" />
        </>
      )}

      {type === 'moon-crescent' && (
        <>
          <path d="M39 16C30 16 23 23 23 32C23 41 30 48 39 48C34 45 31 39 31 32C31 25 34 19 39 16Z" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.28" />
          <circle cx="43" cy="24" r="2" fill="#C9A24D" />
        </>
      )}

      {type === 'daredevil-horns' && (
        <>
          <path d="M21 20L24 27C27 25 37 25 40 27L43 20L45 34C45 43 39 49 32 49C25 49 19 43 19 34L21 20Z" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.2" strokeLinejoin="round" />
          <path d="M25 33H30M34 33H39" stroke="#F4EFE6" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {type === 'sentry-sun' && (
        <>
          <circle cx="32" cy="32" r="11" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.26" />
          <path d="M32 11V17M32 47V53M11 32H17M47 32H53M17 17L22 22M42 42L47 47M47 17L42 22M22 42L17 47" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="32" r="4.5" fill="#0B0B0E" stroke={color} strokeWidth="1.5" />
        </>
      )}

      {type === 'deadpool-mask' && (
        <>
          <circle cx="32" cy="32" r="18" stroke={color} strokeWidth="2.2" fill={color} fillOpacity="0.22" />
          <path d="M32 14V50" stroke="#0B0B0E" strokeWidth="2" />
          <ellipse cx="24.5" cy="31" rx="4.2" ry="6.5" fill="#0B0B0E" />
          <ellipse cx="39.5" cy="31" rx="4.2" ry="6.5" fill="#0B0B0E" />
          <polygon points="22.5,31 27,29.5 26.5,32.5" fill="#F4EFE6" />
          <polygon points="41.5,31 37,29.5 37.5,32.5" fill="#F4EFE6" />
        </>
      )}

      {type === 'wolverine-claws' && (
        <>
          <path d="M21 15L19 49M32 13L32 51M43 15L45 49" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M16 40H48" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {type === 'fantastic-four' && (
        <>
          <circle cx="32" cy="32" r="19" stroke={color} strokeWidth="2.2" fill={color} fillOpacity="0.16" />
          <path d="M35 45V20L21 36H41" stroke="#F4EFE6" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
};

export const VaultArchitectureArt: React.FC = () => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#101016] border border-white/[0.08] rounded-sm">
      <svg
        viewBox="0 0 640 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover"
        aria-label="漫威宇宙时间线星轨建筑视觉图"
      >
        <defs>
          <radialGradient id="vaultGoldGlow" cx="55%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#C9A24D" stopOpacity="0.24" />
            <stop offset="50%" stopColor="#D91E2A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0B0B0E" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sacredRiver" x1="40" y1="180" x2="600" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C9A24D" stopOpacity="0.15" />
            <stop offset="45%" stopColor="#C9A24D" stopOpacity="0.95" />
            <stop offset="72%" stopColor="#D91E2A" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#C9A24D" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        <rect width="640" height="360" fill="#0E0E14" />
        <rect width="640" height="360" fill="url(#vaultGoldGlow)" />

        {/* Architectural grid lines */}
        <g stroke="#FFFFFF" strokeOpacity="0.04" strokeWidth="1">
          <line x1="80" y1="0" x2="80" y2="360" />
          <line x1="200" y1="0" x2="200" y2="360" />
          <line x1="320" y1="0" x2="320" y2="360" />
          <line x1="440" y1="0" x2="440" y2="360" />
          <line x1="560" y1="0" x2="560" y2="360" />
          <line x1="0" y1="90" x2="640" y2="90" />
          <line x1="0" y1="180" x2="640" y2="180" />
          <line x1="0" y1="270" x2="640" y2="270" />
        </g>

        {/* Orbital archive rings */}
        <circle cx="350" cy="180" r="142" stroke="#C9A24D" strokeOpacity="0.16" strokeWidth="1" />
        <circle cx="350" cy="180" r="102" stroke="#C9A24D" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="350" cy="180" r="62" stroke="#D91E2A" strokeOpacity="0.35" strokeWidth="1.2" />

        {/* Sacred timeline + multiverse branches */}
        <path d="M24 180 C160 180, 220 180, 350 180 C445 180, 505 180, 616 180" stroke="url(#sacredRiver)" strokeWidth="2.4" />
        <path d="M350 180 C410 176, 465 130, 595 82" stroke="#C9A24D" strokeOpacity="0.55" strokeWidth="1.4" />
        <path d="M350 180 C425 185, 480 232, 602 276" stroke="#D91E2A" strokeOpacity="0.6" strokeWidth="1.4" />
        <path d="M430 156 C485 128, 535 122, 610 124" stroke="#E0C178" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M445 206 C500 228, 545 236, 610 230" stroke="#D91E2A" strokeOpacity="0.35" strokeWidth="1" />

        {/* Six Infinity Relic Constellation Points */}
        <g>
          <circle cx="132" cy="180" r="5" fill="#3B82F6" />
          <circle cx="132" cy="180" r="11" stroke="#3B82F6" strokeOpacity="0.35" />

          <circle cx="204" cy="180" r="5" fill="#FACC15" />
          <circle cx="204" cy="180" r="11" stroke="#FACC15" strokeOpacity="0.35" />

          <circle cx="268" cy="180" r="5" fill="#EF4444" />
          <circle cx="268" cy="180" r="11" stroke="#EF4444" strokeOpacity="0.35" />

          <circle cx="316" cy="180" r="5" fill="#A855F7" />
          <circle cx="316" cy="180" r="11" stroke="#A855F7" strokeOpacity="0.35" />

          <circle cx="350" cy="180" r="7" fill="#C9A24D" />
          <circle cx="350" cy="180" r="16" stroke="#C9A24D" strokeOpacity="0.5" />

          <circle cx="428" cy="148" r="4.5" fill="#10B981" />
          <circle cx="468" cy="212" r="4.5" fill="#F97316" />
        </g>

        {/* Era markers */}
        <text x="48" y="324" fill="#9A958C" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
          1943 · FIRST AVENGER
        </text>
        <text x="278" y="324" fill="#C9A24D" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
          2023 · ENDGAME NEXUS
        </text>
        <text x="492" y="324" fill="#D91E2A" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
          MULTIVERSE ERA
        </text>
      </svg>
    </div>
  );
};
