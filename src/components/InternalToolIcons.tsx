import React from "react";

type IconProps = { className?: string };

const base = {
  width: 40,
  height: 40,
  viewBox: "0 0 40 40",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": true,
} as const;

/** Instagram-style post frame with a sparkle (post generator) */
export const InstaPostIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...base} className={className}>
    <defs>
      <linearGradient id="ipg-grad" x1="40" y1="40" x2="0" y2="0" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f09433" />
        <stop offset="0.5" stopColor="#dc2743" />
        <stop offset="1" stopColor="#bc1888" />
      </linearGradient>
    </defs>
    <rect x="5" y="5" width="30" height="30" rx="8" stroke="url(#ipg-grad)" strokeWidth="2.5" />
    <circle cx="20" cy="20" r="6.5" stroke="url(#ipg-grad)" strokeWidth="2.5" />
    <circle cx="28.5" cy="11.5" r="1.8" fill="url(#ipg-grad)" />
    <path d="M33 26l1.2 2.8L37 30l-2.8 1.2L33 34l-1.2-2.8L29 30l2.8-1.2z" fill="#fbbc04" />
  </svg>
);

/** Clipboard with check marks (attendance list) */
export const AttendanceListIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...base} className={className}>
    <rect x="8" y="7" width="24" height="29" rx="4" stroke="#4285f4" strokeWidth="2.5" />
    <rect x="14" y="4" width="12" height="6" rx="2" fill="#4285f4" />
    <path d="M13 17l2 2 3.5-3.5" stroke="#34a853" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13 25l2 2 3.5-3.5" stroke="#34a853" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21.5 17.5h6M21.5 25.5h6" stroke="#e3e3e3" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

/** Presentation board with a spark (slide design skill for agents) */
export const SlideDesignIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...base} className={className}>
    <rect x="4" y="7" width="32" height="21" rx="3" stroke="#fbbc04" strokeWidth="2.5" />
    <path d="M20 28v6M14 35h12" stroke="#fbbc04" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M9 23l5-6 4 4 3-3 5 5" stroke="#34a853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M29 10.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" fill="#a8c7fa" />
  </svg>
);

/** Several USB drives with a bolt (multi flasher) */
export const MultiFlasherIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...base} className={className}>
    {[6, 16, 26].map((x, i) => (
      <g key={x}>
        <rect x={x + 1.5} y="6" width="5" height="6" rx="1" stroke="#8e918f" strokeWidth="1.8" />
        <rect x={x} y="12" width="8" height="18" rx="2" fill={["#ea4335", "#4285f4", "#34a853"][i]} />
      </g>
    ))}
    <path d="M22 26l-5 7h4l-2 5 6-8h-4l2-4z" fill="#fbbc04" stroke="#1e1e1e" strokeWidth="1" strokeLinejoin="round" />
  </svg>
);
