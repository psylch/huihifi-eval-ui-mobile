import { INDICATOR_STYLES, SCORE_RANGE, ZONES } from '../constants';
import { dimensionLabel, IS_EN, ZONE_LABELS_EN } from '../i18n';

interface PairScore {
  // Stable composite key (productId::tuningMode). React-friendly and
  // collision-free when two products share a mode name.
  key: string;
  score: number;
}

interface BarChartProps {
  dimensionName: string;
  freqRange: string;
  // Order matches the resolved pair order so index N always gets the
  // Nth INDICATOR_STYLES slot.
  pairScores: PairScore[];
}

const clamp = (x: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, x));

// Map a dB score on [-SCORE_RANGE, +SCORE_RANGE] into a visual
// percentage on [0, 100]. Clamp first so out-of-range scores pin to
// the axis edges instead of overflowing.
function scoreToPosition(score: number): number {
  const clamped = clamp(score, -SCORE_RANGE, SCORE_RANGE);
  return 50 + (clamped / SCORE_RANGE) * 50;
}

export function BarChart({
  dimensionName,
  freqRange,
  pairScores,
}: BarChartProps) {
  return (
    <div
      className="flex flex-col gap-2 pb-6 last:pb-0 last:border-b-0 border-b"
      style={{ borderColor: 'var(--border-inner-well)' }}
    >
      <div className="flex justify-between items-start">
        <div>
          <p
            className="text-[14px] font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            {dimensionLabel(dimensionName)}
          </p>
          <p
            className="text-[10px] mt-0.5"
            style={{ color: 'var(--text-tertiary)' }}
          >
            {freqRange}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 mt-2">
        {pairScores.map((ps, index) => {
          const style = INDICATOR_STYLES[index] ?? INDICATOR_STYLES[0];
          const position = scoreToPosition(ps.score);

          return (
            <div
              key={ps.key}
              className="bar-axis rounded-full"
            >
              <span
                className="absolute top-1/2 left-1/2 w-px h-2 -translate-x-1/2 -translate-y-1/2"
                style={{ background: 'var(--text-tertiary)', opacity: 0.5 }}
              />
              <span
                className={`bar-indicator ${style.shape}`}
                style={{ left: `${position}%` }}
              />
            </div>
          );
        })}
      </div>

      <ZoneRuler />
    </div>
  );
}

// Mini 5-segment color ruler that mirrors ranking v3's zone axis.
// Rendered once per dimension — the position of every indicator above
// can be visually matched against the zone it falls into. Segment
// widths are proportional to dB span on the same ±SCORE_RANGE scale
// used by `scoreToPosition`, so indicators and segments align exactly.
function ZoneRuler() {
  return (
    <div className="mt-2 select-none" aria-hidden="true">
      <div className="flex h-1.5 rounded-full overflow-hidden">
        {ZONES.map((zone) => {
          const widthPct = ((zone.max - zone.min) / (2 * SCORE_RANGE)) * 100;
          return (
            <div
              key={zone.key}
              style={{
                width: `${widthPct}%`,
                backgroundColor: zone.color,
                opacity: 0.55,
              }}
            />
          );
        })}
      </div>
      <div className="flex mt-1">
        {ZONES.map((zone) => {
          const widthPct = ((zone.max - zone.min) / (2 * SCORE_RANGE)) * 100;
          return (
            <div
              key={zone.key}
              // English abbreviations are wider than 轻度(低); the mild zone is
              // only ~17px on a 360px phone, so English uses a slightly smaller face.
              className={`${IS_EN ? 'text-[length:min(8px,2.2vw)] tracking-[-0.025em] leading-tight' : 'text-[9px]'} font-medium text-center`}
              style={{
                width: `${widthPct}%`,
                color: zone.color,
              }}
            >
              {IS_EN ? ZONE_LABELS_EN[zone.key] ?? zone.label : zone.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
