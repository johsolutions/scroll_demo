import React from 'react';
import { BuildText } from '../engine/BuildLayer';

interface SectionIndexBarProps {
  id: string;
  section: string;
  label: string;
}

/**
 * Architectural section telemetry divider (e.g. // 01.00 SEC_CAPABILITIES INDEX [01 / 05])
 */
export const SectionIndexBar: React.FC<SectionIndexBarProps> = ({ id, section, label }) => {
  return (
    <div className="mb-10 flex items-center gap-4">
      <BuildText
        id={id}
        section={section}
        order={0}
        as="div"
        text={label}
        className="font-mono-tech text-[11px] font-medium tracking-[0.18em] text-[#71717A] whitespace-nowrap"
      />
      <div className="h-px flex-1 bg-gradient-to-r from-[#D4193C]/85 via-[#FF6B7A]/25 to-transparent shadow-[0_0_12px_rgba(212,25,60,0.45)]" />
    </div>
  );
};
