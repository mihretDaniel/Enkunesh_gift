type WordmarkProps = {
  className?: string;
  tone?: "berry" | "white" | "ink";
};

export function Wordmark({ className = "", tone = "berry" }: WordmarkProps) {
  const fill = tone === "white" ? "#FFFFFF" : tone === "ink" ? "#1F171A" : "#5A1832";
  const gift = tone === "white" ? "#F4B8CA" : "#D96B90";
  const ribbon = "#5A1832";

  return (
    <span className={`inline-flex items-end gap-0 ${className}`} aria-label="Enku Gifts">
      <span
        className="font-display text-[28px] leading-none tracking-[-0.04em]"
        style={{ color: fill }}
      >
        Enku G
      </span>
      <svg viewBox="0 0 18 24" className="mb-[1px] h-[22px] w-[16px]" aria-hidden>
        <rect x="1" y="10" width="16" height="12" rx="2" fill={gift} />
        <rect x="7.4" y="10" width="3.2" height="12" fill={ribbon} />
        <path d="M9 10C5.6 4.8 1.2 5.6 1.2 8.6c0 2.1 3.1 2.5 7.8 1.4Z" fill={ribbon} />
        <path d="M9 10c3.4-5.2 7.8-4.4 7.8-1.4 0 2.1-3.1 2.5-7.8 1.4Z" fill={ribbon} />
        <circle cx="9" cy="9.2" r="1.5" fill={gift} />
      </svg>
      <span
        className="font-display text-[28px] leading-none tracking-[-0.04em]"
        style={{ color: fill }}
      >
        fts
      </span>
    </span>
  );
}
