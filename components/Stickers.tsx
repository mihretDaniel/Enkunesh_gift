"use client";

import type { PlacedSticker, StickerId } from "@/lib/types";

export const STICKER_OPTIONS: { id: StickerId; label: string }[] = [
  { id: "bow", label: "Satin bow" },
  { id: "heart", label: "Heart" },
  { id: "sparkle", label: "Sparkle" },
  { id: "washi", label: "Washi tape" },
  { id: "stamp", label: "Postage stamp" },
  { id: "star", label: "Star" },
  { id: "flower", label: "Floral doodle" },
];

export function StickerMark({ kind }: { kind: StickerId }) {
  if (kind === "bow") {
    return (
      <svg viewBox="0 0 64 40" className="h-8 w-12" aria-hidden>
        <path d="M32 20c-10-14-24-10-24-2 0 7 10 8 24 2Z" fill="#D96B90" />
        <path d="M32 20c10-14 24-10 24-2 0 7-10 8-24 2Z" fill="#D96B90" />
        <circle cx="32" cy="20" r="5" fill="#5A1832" />
      </svg>
    );
  }
  if (kind === "heart") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
        <path
          d="M16 27S4 19 4 11.5C4 7.4 7 5 10.4 5c2.2 0 4.2 1.2 5.6 3 1.4-1.8 3.4-3 5.6-3C25 5 28 7.4 28 11.5 28 19 16 27 16 27Z"
          fill="#E589A8"
        />
      </svg>
    );
  }
  if (kind === "sparkle") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
        <path d="M16 2 19 13 30 16 19 19 16 30 13 19 2 16 13 13Z" fill="#5A1832" />
      </svg>
    );
  }
  if (kind === "washi") {
    return (
      <span className="inline-block h-5 w-16 rotate-[-8deg] bg-pink" aria-hidden />
    );
  }
  if (kind === "stamp") {
    return (
      <span className="inline-flex h-10 w-8 items-center justify-center border-2 border-dashed border-berry bg-blush text-[9px] font-semibold text-berry">
        ET
      </span>
    );
  }
  if (kind === "star") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
        <path d="m16 3 3.6 8.2 8.9.8-6.8 5.8 2 8.7L16 22.6 8.3 26.5l2-8.7-6.8-5.8 8.9-.8Z" fill="#D96B90" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
      <circle cx="16" cy="16" r="4" fill="#5A1832" />
      <circle cx="16" cy="8" r="4" fill="#F4B8CA" />
      <circle cx="16" cy="24" r="4" fill="#F4B8CA" />
      <circle cx="8" cy="16" r="4" fill="#E589A8" />
      <circle cx="24" cy="16" r="4" fill="#E589A8" />
    </svg>
  );
}

export function StickerLayer({
  stickers,
  onMove,
}: {
  stickers: PlacedSticker[];
  onMove?: (id: string, x: number, y: number) => void;
}) {
  return (
    <>
      {stickers.map((sticker) => (
        <button
          key={sticker.id}
          type="button"
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${sticker.x}%`, top: `${sticker.y}%` }}
          onPointerDown={(event) => {
            if (!onMove) return;
            const parent = event.currentTarget.parentElement;
            if (!parent) return;
            const move = (next: PointerEvent) => {
              const box = parent.getBoundingClientRect();
              const x = Math.min(96, Math.max(4, ((next.clientX - box.left) / box.width) * 100));
              const y = Math.min(96, Math.max(4, ((next.clientY - box.top) / box.height) * 100));
              onMove(sticker.id, x, y);
            };
            const up = () => {
              window.removeEventListener("pointermove", move);
              window.removeEventListener("pointerup", up);
            };
            window.addEventListener("pointermove", move);
            window.addEventListener("pointerup", up);
          }}
        >
          <StickerMark kind={sticker.kind} />
        </button>
      ))}
    </>
  );
}
