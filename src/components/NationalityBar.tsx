import { motion } from 'motion/react';
import React from 'react';
import { tText } from '../shared/analytics';
import type { Locale, NationalityCode, NationalityStat } from '../shared/types';

// Strictly flat, solid architectural colors — zero gradients, zero purple/violet.
export const NATIONALITY_COLOR_CLASS: Record<NationalityCode, string> = {
  JP: 'bg-[#1B3B5A] dark:bg-[#5B9BD5]',
  CN: 'bg-[#B83B2A] dark:bg-[#E05A47]',
  KR: 'bg-[#2D6A4F] dark:bg-[#4EA87E]',
  TW: 'bg-[#B45309] dark:bg-[#E59A38]',
  VN: 'bg-[#0F766E] dark:bg-[#2DD4BF]',
  IN: 'bg-[#854D0E] dark:bg-[#CA8A04]',
  ID: 'bg-[#4D7C0F] dark:bg-[#84CC16]',
  TH: 'bg-[#0369A1] dark:bg-[#38BDF8]',
  DE: 'bg-[#475569] dark:bg-[#94A3B8]',
  US: 'bg-[#334155] dark:bg-[#CBD5E1]',
  FR: 'bg-[#64748B] dark:bg-[#94A3B8]',
  UK: 'bg-[#52525B] dark:bg-[#A1A1AA]',
  SG: 'bg-[#9A3412] dark:bg-[#EA580C]',
  OTHER: 'bg-[#A8A29E] dark:bg-[#52525B]',
};

interface NationalityBarProps {
  stats: NationalityStat[];
  locale: Locale;
  compact?: boolean;
  maxLegend?: number;
}

export const NationalityBar: React.FC<NationalityBarProps> = ({
  stats,
  locale,
  compact = false,
  maxLegend = 5,
}) => {
  const totalPct = stats.reduce((sum, s) => sum + s.percentage, 0) || 100;
  const visibleLegend = stats.slice(0, maxLegend);

  return (
    <div className="space-y-2.5">
      <div
        className={`flex w-full overflow-hidden rounded-sm bg-[#EBE8E1] dark:bg-[#252830] ${
          compact ? 'h-2' : 'h-2.5'
        }`}
        role="img"
        aria-label={visibleLegend
          .map((s) => `${tText(s.name, locale)} ${s.percentage}%`)
          .join(', ')}
      >
        {stats.map((item, index) => {
          const widthPct = (item.percentage / totalPct) * 100;
          return (
            <motion.div
              key={item.code}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.45,
                delay: index * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ width: `${widthPct}%`, transformOrigin: 'left center' }}
              className={`${NATIONALITY_COLOR_CLASS[item.code] || NATIONALITY_COLOR_CLASS.OTHER} h-full border-r border-[#F8F7F4] last:border-r-0 dark:border-[#181A1E]`}
              title={`${tText(item.name, locale)}: ${item.count.toLocaleString()} (${item.percentage}%)`}
            />
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#57534E] dark:text-[#A1A1AA]">
        {visibleLegend.map((item) => (
          <div key={item.code} className="inline-flex items-center gap-1.5">
            <span
              className={`inline-block h-2 w-2 shrink-0 rounded-[2px] ${
                NATIONALITY_COLOR_CLASS[item.code] || NATIONALITY_COLOR_CLASS.OTHER
              }`}
              aria-hidden="true"
            />
            <span className="text-[#18181B] dark:text-[#E4E4E7]">{tText(item.name, locale)}</span>
            <span className="font-mono tabular-nums text-[#78716C] dark:text-[#A1A1AA]">
              {item.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
