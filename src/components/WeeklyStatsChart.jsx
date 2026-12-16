import React, { memo, useMemo } from 'react';
import { lastNDays, thaiWeekday } from '../utils/date.js';

const W = 640;
const H = 240;
const PAD = { top: 24, right: 12, bottom: 36, left: 34 };

/** Weekly reading & vocabulary-memory bar chart drawn with plain SVG (no chart library). */
function WeeklyStatsChart({ stats }) {
  const days = useMemo(
    () =>
      lastNDays(7).map((key) => {
        const d = stats[key] || {};
        return {
          key,
          label: thaiWeekday(key),
          dateLabel: key.slice(8, 10) + '/' + key.slice(5, 7),
          reading: d.sentencesRead || 0,
          memory: (d.reviewRemembered || 0) + (d.quizCorrect || 0),
        };
      }),
    [stats]
  );

  const maxVal = Math.max(4, ...days.map((d) => Math.max(d.reading, d.memory)));
  const niceMax = Math.ceil(maxVal / 4) * 4;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const groupW = innerW / days.length;
  const barW = Math.min(22, groupW / 3);
  const y = (v) => PAD.top + innerH - (v / niceMax) * innerH;
  const ticks = [0, niceMax / 4, niceMax / 2, (niceMax * 3) / 4, niceMax];

  const totals = days.reduce(
    (acc, d) => ({ reading: acc.reading + d.reading, memory: acc.memory + d.memory }),
    { reading: 0, memory: 0 }
  );

  return (
    <div className="chart">
      <div className="chart__legend">
        <span>
          <i className="dot dot--reading" /> ประโยคที่อ่าน (รวม {totals.reading})
        </span>
        <span>
          <i className="dot dot--memory" /> คำที่จำได้ จากรอบทบทวน + Question (รวม {totals.memory})
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart__svg" role="img" aria-label="กราฟสถิติรายสัปดาห์">
        <defs>
          <linearGradient id="gReading" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="gMemory" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} className="chart__grid" />
            <text x={PAD.left - 8} y={y(t) + 4} className="chart__tick" textAnchor="end">
              {Math.round(t)}
            </text>
          </g>
        ))}

        {days.map((d, i) => {
          const cx = PAD.left + groupW * i + groupW / 2;
          return (
            <g key={d.key}>
              <rect
                x={cx - barW - 2}
                y={y(d.reading)}
                width={barW}
                height={Math.max(0, PAD.top + innerH - y(d.reading))}
                rx="5"
                fill="url(#gReading)"
              >
                <title>{`${d.dateLabel}: อ่าน ${d.reading} ประโยค`}</title>
              </rect>
              <rect
                x={cx + 2}
                y={y(d.memory)}
                width={barW}
                height={Math.max(0, PAD.top + innerH - y(d.memory))}
                rx="5"
                fill="url(#gMemory)"
              >
                <title>{`${d.dateLabel}: จำได้ ${d.memory} คำ`}</title>
              </rect>
              {d.reading > 0 && (
                <text x={cx - barW / 2 - 2} y={y(d.reading) - 5} className="chart__val" textAnchor="middle">
                  {d.reading}
                </text>
              )}
              {d.memory > 0 && (
                <text x={cx + barW / 2 + 2} y={y(d.memory) - 5} className="chart__val" textAnchor="middle">
                  {d.memory}
                </text>
              )}
              <text x={cx} y={H - 18} className="chart__day" textAnchor="middle">
                {d.label}
              </text>
              <text x={cx} y={H - 5} className="chart__date" textAnchor="middle">
                {d.dateLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default memo(WeeklyStatsChart);
