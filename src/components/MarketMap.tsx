import { useState } from 'react';
import { m } from 'framer-motion';
import {
  EXPORT_MARKETS,
  type ExportMarket,
  WARDHA_MAP_POINT,
} from '../data/trade';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

interface MarketMapProps {
  compact?: boolean;
}

/**
 * Simplified stylized continental outlines projected cleanly to 1000x500
 * matching market node coordinates in src/data/trade.ts.
 */
const CONTINENT_PATHS = [
  // North & Central America
  'M118,95 L195,72 L285,68 L340,104 L302,158 L266,184 L238,225 L204,248 L178,222 L154,182 L114,142 Z',
  // South America
  'M242,256 L296,262 L338,318 L314,386 L278,448 L254,432 L248,354 L232,300 Z',
  // Europe + UK region
  'M450,118 L512,92 L572,102 L584,148 L544,174 L488,176 L456,154 Z',
  // Africa
  'M462,196 L546,192 L592,238 L576,312 L538,388 L498,378 L478,300 L446,246 Z',
  // Asia + Indian Subcontinent + SE Asia
  'M582,110 L710,82 L852,96 L878,158 L830,214 L794,274 L760,296 L746,246 L710,248 L694,284 L670,238 L628,236 L596,192 Z',
  // Maritime SE Asia & Australia
  'M788,334 L868,336 L894,398 L842,424 L782,396 Z',
] as const;

function routePathD(target: ExportMarket): string {
  const sx = WARDHA_MAP_POINT.x;
  const sy = WARDHA_MAP_POINT.y;
  const tx = target.x;
  const ty = target.y;
  const midX = (sx + tx) / 2;
  const distance = Math.hypot(tx - sx, ty - sy);
  const arcLift = Math.max(26, distance * 0.24);
  const midY = Math.min(sy, ty) - arcLift;
  return `M ${sx} ${sy} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${tx} ${ty}`;
}

export function MarketMap({ compact = false }: MarketMapProps) {
  const [activeId, setActiveId] = useState<string>(EXPORT_MARKETS[2].id); // UAE default highlight
  const reduced = useReducedMotionPreference();

  const activeMarket =
    EXPORT_MARKETS.find((item) => item.id === activeId) ?? EXPORT_MARKETS[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Interactive SVG Route Map (Hidden below 640px per responsive design rule) */}
      <div className="hidden sm:block lg:col-span-8">
        <div className="panel-hairline relative overflow-hidden rounded-[24px] bg-[var(--surface)] p-5 sm:p-7">
          {/* Top coordinate bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span className="font-mono-tech text-[var(--ink)]">
                Origin: {WARDHA_MAP_POINT.name}
              </span>
            </div>
            <span className="font-mono-tech text-[var(--primary)]" translate="no">
              {WARDHA_MAP_POINT.coordsLabel}
            </span>
          </div>

          <div className="relative">
            <svg
              viewBox="0 0 1000 500"
              role="img"
              aria-labelledby="market-map-title market-map-desc"
              className="h-auto w-full select-none"
            >
              <title id="market-map-title">
                Chandan International Export Target Route Map
              </title>
              <desc id="market-map-desc">
                Interactive map illustrating target export corridors originating from Wardha,
                Maharashtra, India to Canada, United Kingdom, United Arab Emirates, Bangladesh,
                Sri Lanka, Malaysia, and Vietnam.
              </desc>

              {/* Subtle graticule lines */}
              <g stroke="var(--map-grid)" strokeWidth="1" strokeDasharray="3 5">
                {[100, 175, 250, 325, 400].map((y) => (
                  <line key={`lat-${y}`} x1="40" y1={y} x2="960" y2={y} />
                ))}
                {[160, 320, 480, 640, 800].map((x) => (
                  <line key={`lng-${x}`} x1={x} y1="40" x2={x} y2="460" />
                ))}
              </g>

              {/* Continental shapes */}
              <g fill="var(--map-land)" stroke="var(--map-land-stroke)" strokeWidth="1.15">
                {CONTINENT_PATHS.map((d, idx) => (
                  <path key={idx} d={d} />
                ))}
              </g>

              {/* Trade route arcs */}
              {EXPORT_MARKETS.map((market) => {
                const isSelected = market.id === activeId;
                const d = routePathD(market);
                return (
                  <g key={market.id}>
                    <path
                      d={d}
                      fill="none"
                      stroke={isSelected ? 'var(--map-highlight)' : 'var(--map-route)'}
                      strokeOpacity={isSelected ? 0.92 : 0.28}
                      strokeWidth={isSelected ? 2.2 : 1.25}
                      strokeDasharray={isSelected ? undefined : '4 5'}
                    />
                    {!reduced && isSelected && (
                      <m.path
                        d={d}
                        fill="none"
                        stroke="var(--map-highlight)"
                        strokeWidth={2.4}
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.4 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{
                          duration: 0.9,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Wardha Origin Beacon */}
              <g>
                <circle
                  cx={WARDHA_MAP_POINT.x}
                  cy={WARDHA_MAP_POINT.y}
                  r="11"
                  fill="var(--map-highlight)"
                  fillOpacity="0.2"
                />
                <circle
                  cx={WARDHA_MAP_POINT.x}
                  cy={WARDHA_MAP_POINT.y}
                  r="4.5"
                  fill="var(--map-highlight)"
                  stroke="var(--surface)"
                  strokeWidth="1.5"
                />
                <text
                  x={WARDHA_MAP_POINT.x - 10}
                  y={WARDHA_MAP_POINT.y + 19}
                  textAnchor="end"
                  fill="var(--accent-text)"
                  fontSize="10"
                  fontFamily="Geist Mono Variable, monospace"
                  letterSpacing="0.08em"
                >
                  WARDHA
                </text>
              </g>

              {/* Destination Nodes */}
              {EXPORT_MARKETS.map((market) => {
                const isSelected = market.id === activeId;
                return (
                  <g
                    key={`pin-${market.id}`}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveId(market.id)}
                    onClick={() => setActiveId(market.id)}
                  >
                    <circle
                      cx={market.x}
                      cy={market.y}
                      r={isSelected ? 11 : 7}
                      fill={isSelected ? 'var(--map-highlight)' : 'var(--map-route)'}
                      fillOpacity={isSelected ? 0.24 : 0.16}
                    />
                    <circle
                      cx={market.x}
                      cy={market.y}
                      r={isSelected ? 5 : 3.8}
                      fill={isSelected ? 'var(--map-highlight)' : 'var(--map-route)'}
                      stroke="var(--surface)"
                      strokeWidth="1.4"
                    />
                    {isSelected && (
                      <text
                        x={market.x}
                        y={market.y - 14}
                        textAnchor="middle"
                        fill="var(--ink)"
                        fontSize="11"
                        fontFamily="Geist Variable, sans-serif"
                        fontWeight="500"
                      >
                        {market.name}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active Corridor Readout */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
            <div>
              <p className="font-mono-tech text-[var(--muted)]">Selected Corridor</p>
              <p className="mt-0.5 text-lg font-medium text-[var(--ink)]">
                Wardha, India to {activeMarket.name}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-mono-tech text-[var(--accent-text)]">{activeMarket.hub}</p>
              <p className="font-mono-tech mt-0.5 text-[var(--muted)]" translate="no">
                {activeMarket.coordsLabel}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Synced Accessible Target Markets Directory (always visible, serves as full fallback < 640px) */}
      <div className="lg:col-span-4">
        <div className="panel-hairline rounded-[24px] bg-[var(--surface)] p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between border-b border-[var(--line)] pb-3.5">
            <span className="font-mono-tech text-[var(--primary)]">
              Target Markets ({EXPORT_MARKETS.length})
            </span>
            <span className="font-mono-tech text-[var(--muted)]">Developing</span>
          </div>

          <ul className="divide-y divide-[var(--line)]/60" aria-label="Target export markets">
            {EXPORT_MARKETS.map((market, index) => {
              const isSelected = market.id === activeId;
              return (
                <li key={market.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(market.id)}
                    onMouseEnter={() => setActiveId(market.id)}
                    onFocus={() => setActiveId(market.id)}
                    aria-pressed={isSelected}
                    className={`flex w-full min-h-12 items-center justify-between gap-3 py-3 px-2.5 text-left rounded-[10px] transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[var(--surface-2)] text-[var(--ink)]'
                        : 'text-[var(--muted)] hover:bg-[var(--surface-2)]/60 hover:text-[var(--ink)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[0.9375rem] font-medium truncate text-[var(--ink)]">
                        <span className="font-mono-tech mr-2.5 text-[var(--muted)]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {market.name}
                      </p>
                      {!compact && (
                        <p className="mt-0.5 pl-7 text-xs text-[var(--muted)]">
                          {market.region} · {market.hub}
                        </p>
                      )}
                    </div>
                    <span
                      aria-hidden="true"
                      className={`size-2 shrink-0 rounded-full transition-colors ${
                        isSelected ? 'bg-[var(--accent)]' : 'bg-[var(--primary)]/40'
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="mt-4 border-t border-[var(--line)] pt-4 text-xs leading-relaxed text-[var(--muted)]">
            Chandan International is actively exploring buyer relationships across these target
            markets and welcomes trade enquiries worldwide.
          </p>
        </div>
      </div>
    </div>
  );
}
