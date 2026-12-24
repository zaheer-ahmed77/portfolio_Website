type P = { size?: number; className?: string };

function base(size = 18) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
}

export const ArrowUpRightIcon = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}><path d="M7 17 17 7M9 7h8v8" /></svg>
);
export const ArrowRightIcon = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);
export const ArrowUpIcon = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 20V5M6 11l6-6 6 6" /></svg>
);
export const PlusIcon = ({ size = 20, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 5v14M5 12h14" /></svg>
);
export const CopyIcon = ({ size = 15, className }: P) => (
  <svg {...base(size)} className={className}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
);
export const CheckIcon = ({ size = 15, className }: P) => (
  <svg {...base(size)} className={className}><path d="M20 6.5 9.5 17 4 11.5" /></svg>
);
export const AlertIcon = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3 2.5 20h19L12 3Z" /><path d="M12 10v4.5M12 17.4h.01" /></svg>
);
export const SpinnerIcon = ({ size = 17, className }: P) => (
  <svg {...base(size)} className={className} style={{ animation: "spin 0.8s linear infinite" }}><path d="M21 12a9 9 0 1 1-3-6.7" /></svg>
);
export const MenuIcon = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M3 7h18M3 12h18M3 17h12" /></svg>
);
export const CloseIcon = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const AsteriskIcon = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" /></svg>
);
export const SendIcon = ({ size = 17, className }: P) => (
  <svg {...base(size)} className={className}><path d="m21.5 2.5-6.8 19-3.9-8.6-8.6-3.9 19.3-6.5Z" /><path d="M21.5 2.5 10.8 12.9" /></svg>
);

export const GithubMark = ({ size = 18, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.67.41.36.77 1.08.77 2.18v3.23c0 .31.21.68.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

export const LinkedinMark = ({ size = 18, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
  </svg>
);

export const DownloadIcon = ({ size = 17, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 4v11M7 11l5 5 5-5M4 20h16" /></svg>
);
