"use client";

import { useMemo, useState } from "react";
import { KEEPSAKE_PRICES, formatEtb } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import type { PlacedSticker, PostcardFont, PostcardLayout, StickerId } from "@/lib/types";
import { STICKER_OPTIONS, StickerLayer, StickerMark } from "./Stickers";

const FONTS: { id: PostcardFont; label: string; className: string }[] = [
  { id: "script", label: "Handwritten", className: "font-script" },
  { id: "editorial", label: "Editorial serif", className: "font-editorial" },
  { id: "sans", label: "Chic sans", className: "font-sans" },
  { id: "retro", label: "Y2K display", className: "font-retro" },
];

const LAYOUTS: { id: PostcardLayout; label: string }[] = [
  { id: "scallop", label: "Scalloped frame" },
  { id: "postage", label: "Postage stamp" },
  { id: "airmail", label: "Airmail" },
  { id: "polaroid", label: "Polaroid" },
  { id: "coquette", label: "Coquette bow" },
];

const COLORS = ["#FFFFFF", "#FFF7FA", "#F4B8CA", "#E589A8", "#5A1832"];

export function PostcardStudio() {
  const { addKeepsake, activeBox } = useStore();
  const [to, setTo] = useState(activeBox.recipient);
  const [from, setFrom] = useState("With love, Enku");
  const [message, setMessage] = useState("A little note, tucked into your box.");
  const [font, setFont] = useState<PostcardFont>("script");
  const [layout, setLayout] = useState<PostcardLayout>("scallop");
  const [color, setColor] = useState("#FFF7FA");
  const [stickers, setStickers] = useState<PlacedSticker[]>([
    { id: "s1", kind: "bow", x: 82, y: 16 },
    { id: "s2", kind: "heart", x: 16, y: 78 },
    { id: "s3", kind: "stamp", x: 86, y: 78 },
  ]);
  const [flipped, setFlipped] = useState(false);
  const [added, setAdded] = useState(false);

  const fontClass = useMemo(
    () => FONTS.find((entry) => entry.id === font)?.className ?? "font-script",
    [font],
  );
  const ink = color === "#5A1832" ? "#FFFFFF" : "#5A1832";

  function addSticker(kind: StickerId) {
    setStickers((current) => [
      ...current,
      { id: `st-${Date.now()}`, kind, x: 50, y: 50 },
    ]);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="border border-[#f0d5de] bg-blush p-5">
        <p className="text-xs text-deep-rose">Live front and back</p>
        <h3 className="font-display text-3xl text-berry">Postcard designer</h3>
        <div className="relative mx-auto mt-5 max-w-xl [perspective:1400px]">
          <div className={`postcard-flip relative min-h-[360px] ${flipped ? "is-back" : ""}`}>
            <article
              className={`postcard-face absolute inset-0 overflow-hidden ${layoutClass(layout)}`}
              style={{ background: color, color: ink }}
            >
              {layout === "airmail" ? <AirmailBars /> : null}
              <div className="relative h-full p-6">
                {layout === "coquette" ? (
                  <div className="absolute right-4 top-3">
                    <StickerMark kind="bow" />
                  </div>
                ) : null}
                <p className="text-xs tracking-[0.18em]">ENKU POSTCARD</p>
                <p className={`mt-8 text-3xl leading-snug ${fontClass}`}>{message}</p>
                <div className="absolute bottom-6 left-6 right-6 flex justify-between text-sm">
                  <span>To {to || "someone dear"}</span>
                  <span>{from}</span>
                </div>
                <StickerLayer
                  stickers={stickers}
                  onMove={(id, x, y) =>
                    setStickers((current) =>
                      current.map((sticker) => (sticker.id === id ? { ...sticker, x, y } : sticker)),
                    )
                  }
                />
              </div>
            </article>
            <article className="postcard-face postcard-back absolute inset-0 overflow-hidden border border-[#f0d5de] bg-white p-6 text-berry">
              {layout === "airmail" ? <AirmailBars /> : null}
              <div className="relative grid h-full grid-cols-[1.2fr_0.8fr] gap-4 pt-3">
                <div>
                  <p className="text-xs tracking-[0.18em]">A NOTE FROM THE BOX</p>
                  <p className={`mt-6 text-2xl leading-snug ${fontClass}`}>{message}</p>
                  <p className="mt-8 text-sm">{from}</p>
                </div>
                <div className="border-l border-[#f0d5de] pl-4">
                  <div className="ml-auto flex h-16 w-12 items-center justify-center border-2 border-dashed border-berry bg-blush text-[10px]">
                    STAMP
                  </div>
                  <p className="mt-8 text-sm">To</p>
                  <p className={`text-2xl ${fontClass}`}>{to || "Someone dear"}</p>
                  <p className="mt-6 text-sm">Addis Ababa</p>
                </div>
              </div>
            </article>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-full border border-berry px-4 py-2 text-sm text-berry"
            onClick={() => setFlipped((value) => !value)}
          >
            {flipped ? "Show front" : "Flip to back"}
          </button>
          <button
            type="button"
            className="rounded-full bg-berry px-4 py-2 text-sm text-white"
            onClick={() => {
              addKeepsake({
                id: `postcard-${Date.now()}`,
                kind: "postcard",
                price: KEEPSAKE_PRICES.postcard,
                to,
                from,
                message,
                font,
                layout,
                color,
                stickers,
              });
              setAdded(true);
            }}
          >
            Add postcard to {activeBox.recipient}&apos;s box · {formatEtb(KEEPSAKE_PRICES.postcard)}
          </button>
        </div>
        {added ? (
          <p className="mt-3 bg-white px-3 py-2 text-sm text-berry">
            Enku Gifts prints this postcard and tucks it into the gift box.
          </p>
        ) : null}
      </div>

      <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
        <label className="block text-sm">
          To
          <input className="mt-1 w-full border border-[#f0d5de] bg-white px-3 py-2" value={to} onChange={(e) => setTo(e.target.value)} />
        </label>
        <label className="block text-sm">
          From
          <input className="mt-1 w-full border border-[#f0d5de] bg-white px-3 py-2" value={from} onChange={(e) => setFrom(e.target.value)} />
        </label>
        <label className="block text-sm">
          Message
          <textarea className="mt-1 min-h-24 w-full border border-[#f0d5de] bg-white px-3 py-2" value={message} onChange={(e) => setMessage(e.target.value)} />
        </label>
        <fieldset>
          <legend className="text-sm">Layout</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {LAYOUTS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={`rounded-full px-3 py-1.5 text-sm ${layout === entry.id ? "bg-berry text-white" : "bg-blush text-berry"}`}
                onClick={() => setLayout(entry.id)}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm">Font</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {FONTS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={`rounded-full px-3 py-1.5 text-sm ${font === entry.id ? "bg-berry text-white" : "bg-blush text-berry"}`}
                onClick={() => setFont(entry.id)}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm">Paper color</legend>
          <div className="mt-2 flex gap-2">
            {COLORS.map((entry) => (
              <button
                key={entry}
                type="button"
                aria-label={`Paper ${entry}`}
                className={`h-8 w-8 rounded-full border ${color === entry ? "border-berry" : "border-[#f0d5de]"}`}
                style={{ background: entry }}
                onClick={() => setColor(entry)}
              />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm">Stickers and stamps</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {STICKER_OPTIONS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="rounded-full bg-blush px-3 py-1.5 text-sm text-berry"
                onClick={() => addSticker(entry.id)}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </fieldset>
      </form>
    </div>
  );
}

function AirmailBars() {
  return (
    <div className="flex h-3">
      {Array.from({ length: 16 }).map((_, index) => (
        <span key={index} className={`h-3 flex-1 ${index % 2 === 0 ? "bg-berry" : "bg-rose"}`} />
      ))}
    </div>
  );
}

function layoutClass(layout: PostcardLayout) {
  if (layout === "scallop") return "rounded-[28px] border-[10px] border-pink";
  if (layout === "postage") return "border-[10px] border-dashed border-berry";
  if (layout === "airmail") return "border-[8px] border-berry";
  if (layout === "polaroid") return "border-[16px] border-white shadow-[0_12px_30px_rgba(90,24,50,0.12)]";
  return "rounded-[32px] border-[8px] border-deep-rose";
}
