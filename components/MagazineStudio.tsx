"use client";

import { useState } from "react";
import { DEMO_PHOTOS, KEEPSAKE_PRICES, formatEtb } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import type { MagazineFont, MagazineTemplate, PlacedSticker, StickerId } from "@/lib/types";
import { STICKER_OPTIONS, StickerLayer } from "./Stickers";

const TEMPLATES: { id: MagazineTemplate; label: string; note: string }[] = [
  { id: "cover", label: "Cover Issue", note: "A glossy cover with a big masthead." },
  { id: "scrapbook", label: "Scrapbook Love Zine", note: "Layered notes, tape, and a love letter." },
  { id: "polaroid", label: "Polaroid Memory Spread", note: "Instant photos and a handwritten caption." },
  { id: "bestie", label: "Bestie Editorial", note: "A friendship issue with a pull quote." },
];

const FONTS: { id: MagazineFont; label: string; className: string }[] = [
  { id: "editorial", label: "Editorial serif", className: "font-editorial" },
  { id: "retro", label: "Y2K display", className: "font-retro" },
  { id: "script", label: "Handwritten", className: "font-script" },
  { id: "sans", label: "Minimal sans", className: "font-sans" },
];

export function MagazineStudio() {
  const { addKeepsake, activeBox } = useStore();
  const [template, setTemplate] = useState<MagazineTemplate>("cover");
  const [font, setFont] = useState<MagazineFont>("editorial");
  const [coverTitle, setCoverTitle] = useState("ENKU");
  const [headline, setHeadline] = useState("The one we adore");
  const [pullQuote, setPullQuote] = useState("You make ordinary days feel like a celebration.");
  const [story, setStory] = useState(
    "This little issue is for the person who deserves a whole magazine, not just a card.",
  );
  const [photo, setPhoto] = useState(DEMO_PHOTOS[0].src);
  const [stickers, setStickers] = useState<PlacedSticker[]>([
    { id: "m1", kind: "sparkle", x: 88, y: 14 },
    { id: "m2", kind: "washi", x: 22, y: 18 },
    { id: "m3", kind: "bow", x: 78, y: 86 },
  ]);
  const [added, setAdded] = useState(false);
  const fontClass = FONTS.find((entry) => entry.id === font)?.className ?? "font-editorial";

  function addSticker(kind: StickerId) {
    setStickers((current) => [...current, { id: `mz-${Date.now()}`, kind, x: 50, y: 42 }]);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
      <form className="space-y-5 border border-[#f0d5de] bg-blush p-5" onSubmit={(event) => event.preventDefault()}>
        <div>
          <p className="text-xs text-deep-rose">Printed keepsake</p>
          <h3 className="font-display text-3xl text-berry">Mini-magazine creator</h3>
          <p className="mt-2 text-sm leading-6">
            Pick a template, drop in a photo, write the story, then place stickers. Enku Gifts prints the finished issue and tucks it into the box.
          </p>
        </div>
        <fieldset>
          <legend className="text-sm">Template</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {TEMPLATES.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={`border px-3 py-3 text-left ${template === entry.id ? "border-berry bg-white" : "border-[#f0d5de] bg-white/70"}`}
                onClick={() => setTemplate(entry.id)}
              >
                <span className="block font-medium text-berry">{entry.label}</span>
                <span className="text-sm text-ink/70">{entry.note}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block text-sm">
          Upload a photo
          <input
            className="mt-1 block w-full text-sm"
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => setPhoto(String(reader.result));
              reader.readAsDataURL(file);
            }}
          />
        </label>
        <div>
          <p className="text-sm">Sample photos for demoing</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {DEMO_PHOTOS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={`overflow-hidden border ${photo === entry.src ? "border-berry" : "border-[#f0d5de]"}`}
                onClick={() => setPhoto(entry.src)}
              >
                <img src={entry.src} alt={entry.label} className="h-16 w-16 object-cover" />
              </button>
            ))}
          </div>
        </div>
        <label className="block text-sm">
          Masthead
          <input className="mt-1 w-full border border-[#f0d5de] bg-white px-3 py-2" value={coverTitle} onChange={(e) => setCoverTitle(e.target.value)} />
        </label>
        <label className="block text-sm">
          Headline
          <input className="mt-1 w-full border border-[#f0d5de] bg-white px-3 py-2" value={headline} onChange={(e) => setHeadline(e.target.value)} />
        </label>
        <label className="block text-sm">
          Pull quote
          <input className="mt-1 w-full border border-[#f0d5de] bg-white px-3 py-2" value={pullQuote} onChange={(e) => setPullQuote(e.target.value)} />
        </label>
        <label className="block text-sm">
          Story
          <textarea className="mt-1 min-h-24 w-full border border-[#f0d5de] bg-white px-3 py-2" value={story} onChange={(e) => setStory(e.target.value)} />
        </label>
        <div>
          <p className="text-sm">Aesthetic fonts</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {FONTS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={`rounded-full px-3 py-1.5 text-sm ${font === entry.id ? "bg-berry text-white" : "bg-white text-berry"}`}
                onClick={() => setFont(entry.id)}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm">Stickers and stamps</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {STICKER_OPTIONS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="rounded-full bg-white px-3 py-1.5 text-sm text-berry"
                onClick={() => addSticker(entry.id)}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="rounded-full bg-berry px-4 py-2 text-sm text-white"
          onClick={() => {
            addKeepsake({
              id: `magazine-${Date.now()}`,
              kind: "magazine",
              price: KEEPSAKE_PRICES.magazine,
              template,
              font,
              coverTitle,
              headline,
              pullQuote,
              story,
              photo,
              stickers,
            });
            setAdded(true);
          }}
        >
          Add magazine to {activeBox.recipient}&apos;s box · {formatEtb(KEEPSAKE_PRICES.magazine)}
        </button>
        {added ? (
          <p className="bg-white px-3 py-2 text-sm text-berry">
            Enku Gifts prints this mini-magazine and tucks it into the gift box.
          </p>
        ) : null}
      </form>

      <div>
        <p className="mb-3 text-sm text-berry">Live cover preview · drag stickers to place them</p>
        <MagazinePreview
          template={template}
          fontClass={fontClass}
          coverTitle={coverTitle}
          headline={headline}
          pullQuote={pullQuote}
          story={story}
          photo={photo}
          stickers={stickers}
          onMove={(id, x, y) =>
            setStickers((current) =>
              current.map((sticker) => (sticker.id === id ? { ...sticker, x, y } : sticker)),
            )
          }
        />
      </div>
    </div>
  );
}

function MagazinePreview({
  template,
  fontClass,
  coverTitle,
  headline,
  pullQuote,
  story,
  photo,
  stickers,
  onMove,
}: {
  template: MagazineTemplate;
  fontClass: string;
  coverTitle: string;
  headline: string;
  pullQuote: string;
  story: string;
  photo: string;
  stickers: PlacedSticker[];
  onMove: (id: string, x: number, y: number) => void;
}) {
  return (
    <article className="relative min-h-[620px] overflow-hidden border border-[#f0d5de] bg-white shadow-[0_18px_40px_rgba(90,24,50,0.12)]">
      {template === "cover" ? (
        <div className="flex h-full min-h-[620px] flex-col">
          <div className="flex items-end justify-between bg-pink px-5 py-4 text-berry">
            <p className={`text-5xl leading-none ${fontClass}`}>{coverTitle}</p>
            <div className="text-right text-xs">
              <p>ISSUE 01</p>
              <p>ADDIS ABABA</p>
            </div>
          </div>
          <div className="relative">
            <img src={photo} alt="" className="h-80 w-full object-cover" />
            <p className={`absolute bottom-4 left-4 bg-white px-3 py-2 text-2xl text-berry ${fontClass}`}>{headline}</p>
          </div>
          <div className="space-y-3 p-5">
            <p className={`text-xl text-deep-rose ${fontClass}`}>“{pullQuote}”</p>
            <p className="text-sm leading-6">{story}</p>
            <div className="flex gap-1 pt-2">
              {Array.from({ length: 18 }).map((_, index) => (
                <span key={index} className={`h-8 ${index % 3 === 0 ? "w-1 bg-berry" : "w-0.5 bg-rose"}`} />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {template === "scrapbook" ? (
        <div className="min-h-[620px] bg-blush p-5">
          <p className="text-xs text-deep-rose">LOVE ZINE</p>
          <p className={`text-4xl text-berry ${fontClass}`}>{coverTitle}</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <img src={photo} alt="" className="h-52 w-full rotate-[-3deg] border-8 border-white object-cover" />
            <div className="rotate-[2deg] bg-white p-4">
              <p className={`text-2xl text-berry ${fontClass}`}>{headline}</p>
              <p className="mt-3 text-sm leading-6">{story}</p>
            </div>
          </div>
          <div className="mt-6 bg-white p-4">
            <p className={`text-2xl text-deep-rose ${fontClass}`}>“{pullQuote}”</p>
          </div>
        </div>
      ) : null}

      {template === "polaroid" ? (
        <div className="min-h-[620px] bg-white p-6">
          <p className="text-xs tracking-[0.2em] text-berry">MEMORY SPREAD</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="bg-blush p-3 pb-8">
              <img src={photo} alt="" className="h-56 w-full object-cover" />
              <p className={`mt-3 text-center text-xl text-berry ${fontClass}`}>{headline}</p>
            </div>
            <div className="bg-pink p-3 pb-8">
              <img src={photo} alt="" className="h-56 w-full object-cover" />
              <p className={`mt-3 text-center text-xl text-berry ${fontClass}`}>{coverTitle}</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-6">{story}</p>
          <p className={`mt-4 text-xl text-deep-rose ${fontClass}`}>{pullQuote}</p>
        </div>
      ) : null}

      {template === "bestie" ? (
        <div className="grid min-h-[620px] md:grid-cols-2">
          <img src={photo} alt="" className="h-full min-h-64 w-full object-cover" />
          <div className="flex flex-col justify-between bg-berry p-6 text-white">
            <div>
              <p className="text-xs text-pink">BESTIE EDITORIAL</p>
              <p className={`mt-2 text-4xl ${fontClass}`}>{coverTitle}</p>
            </div>
            <div>
              <h3 className={`text-3xl ${fontClass}`}>{headline}</h3>
              <p className="mt-4 text-sm leading-6 text-white/90">{story}</p>
              <p className={`mt-6 text-2xl text-pink ${fontClass}`}>“{pullQuote}”</p>
            </div>
          </div>
        </div>
      ) : null}

      <StickerLayer stickers={stickers} onMove={onMove} />
    </article>
  );
}
