import React from 'react';
import brandMark from '../assets/tech-by-teddy-mark.png';

export default function BrandLogo({ compact = false, className = '' }) {
  return (
    <div className={`group inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black shadow-[0_0_22px_rgba(56,189,248,0.32)] ring-1 ring-[#38BDF8]/35 transition-shadow duration-300 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.52)]">
        <img
          src={brandMark}
          alt="Tech by Teddy logo"
          width="40"
          height="40"
          className="h-full w-full rounded-full object-cover"
        />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-sm font-bold tracking-[0.14em] text-white sm:text-[15px]">
            TECH BY <span className="text-[#B58AFF]">TEDDY</span>
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-mist/80">
            Software Studio
          </span>
        </div>
      )}
    </div>
  );
}
