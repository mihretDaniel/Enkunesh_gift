"use client";

import { useMemo, useState } from "react";
import {
  ITEM_FILTERS,
  PACKAGE_FILTERS,
  WRAPS,
  formatEtb,
  itemById,
  items,
  packageById,
  packages,
  wrapById,
} from "@/lib/catalog";
import { StoreProvider, useStore } from "@/lib/store";
import type { CheckoutDetails, ItemCategory, PackageCategory, ReadyPackage, ShopItem } from "@/lib/types";
import { MagazineStudio } from "./MagazineStudio";
import { PostcardStudio } from "./PostcardStudio";
import { VideoStudio } from "./VideoStudio";
import { Wordmark } from "./Wordmark";

export function StoreApp() {
  return (
    <StoreProvider>
      <Storefront />
    </StoreProvider>
  );
}

function Storefront() {
  const store = useStore();
  const [packageFilter, setPackageFilter] = useState<"all" | PackageCategory>("all");
  const [itemFilter, setItemFilter] = useState<"all" | ItemCategory>("all");
  const [detail, setDetail] = useState<ReadyPackage | ShopItem | null>(null);
  const [keepsakeTab, setKeepsakeTab] = useState<"postcard" | "magazine" | "video">("magazine");
  const [vendorOpen, setVendorOpen] = useState(false);
  const [sealName, setSealName] = useState<string | null>(null);
  const [nextName, setNextName] = useState("");
  const [orderId, setOrderId] = useState<string | null>(null);

  const visiblePackages = useMemo(
    () => packages.filter((entry) => packageFilter === "all" || entry.category === packageFilter),
    [packageFilter],
  );
  const visibleItems = useMemo(
    () => items.filter((entry) => itemFilter === "all" || entry.category === itemFilter),
    [itemFilter],
  );

  const featured = packages.find((entry) => entry.justLanded) ?? packages[3];

  return (
    <div className="bg-white pb-28 text-ink">
      <header className="sticky top-0 z-30 border-b border-[#f0d5de] bg-white/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="shrink-0">
            <Wordmark />
          </a>
          <nav className="hidden items-center gap-5 text-sm md:flex">
            <a href="#packages">Ready-made</a>
            <a href="#handmade">Handmade</a>
            <a href="#build">Build a box</a>
            <a href="#keepsakes">Keepsakes</a>
            <a href="#about">About</a>
          </nav>
          <button
            type="button"
            className="rounded-full bg-berry px-4 py-2 text-sm text-white"
            onClick={() => store.setCartOpen(true)}
          >
            Cart · {store.sealedBoxes.length}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="bg-blush">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div>
              <p className="hero-copy text-sm text-berry">Your trusted gifting partner</p>
              <h1 className="mt-4 font-display text-6xl leading-[0.9] text-berry sm:text-7xl lg:text-8xl">
                <span className="hero-word block">Gifts that</span>
                <span className="hero-word block">feel like</span>
                <span className="hero-word block">a love letter.</span>
              </h1>
              <p className="hero-copy mt-6 max-w-md text-base leading-7">
                Ready-made boxes, handmade pieces, and printed keepsakes for the people you love in Addis Ababa.
              </p>
              <div className="hero-copy mt-8 flex flex-wrap gap-3">
                <a href="#packages" className="rounded-full bg-berry px-5 py-3 text-sm text-white">
                  Shop ready-made boxes
                </a>
                <a href="#build" className="rounded-full border border-berry bg-white px-5 py-3 text-sm text-berry">
                  Build your own package
                </a>
              </div>
            </div>
            <div className="hero-showcase relative">
              <div className="overflow-hidden bg-pink p-4">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="h-[420px] w-full object-cover"
                />
              </div>
              <div className="float-badge absolute -left-3 top-8 bg-white px-4 py-3 shadow-[0_12px_30px_rgba(90,24,50,0.12)]">
                <p className="text-xs text-deep-rose">Just landed</p>
                <p className="font-display text-xl text-berry">{featured.title}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-deep-rose px-4 py-5 text-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
            <p className="font-display text-2xl">Build a box for every person on your list.</p>
            <a href="#build" className="rounded-full bg-white px-4 py-2 text-sm text-berry">
              Open the gift studio
            </a>
          </div>
        </section>

        <section className="bg-pink px-4 py-10">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <img
              src="/images/ready-made/moms-diaper-bouquet.jpg"
              alt="New Mom Diaper Rose Bouquet"
              className="h-[420px] w-full object-cover"
            />
            <div>
              <p className="text-sm text-berry">For mothers · Enku original</p>
              <h2 className="mt-2 font-display text-5xl text-berry">New Mom Diaper Rose Bouquet</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-ink">
                Hand-rolled newborn diaper roses wrapped in pastel pink & baby blue paper with pearl-trimmed mesh and a satin ribbon bow — a signature Enku Gifts gift for new mothers and baby showers.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-full bg-berry px-5 py-3 text-sm text-white"
                  onClick={() => {
                    store.setPackage("pkg-diaper-bouquet");
                    store.setStudioOpen(true);
                  }}
                >
                  Add to {store.activeBox.recipient}&apos;s box
                </button>
                <button
                  type="button"
                  className="rounded-full border border-berry px-5 py-3 text-sm text-berry"
                  onClick={() => {
                    setPackageFilter("moms");
                    document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  See gifts for mothers
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="packages" className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-5xl text-berry">Ready-made packages</h2>
              <p className="mt-3 max-w-xl text-sm leading-6">
                Enku originals and curated boxes, priced in ETB, with a clear list of what is inside. Filter by Cultural, For Women, For Men, For Mothers, or Handmade.
              </p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {PACKAGE_FILTERS.map((filter) => {
              const count =
                filter.id === "all"
                  ? packages.length
                  : packages.filter((entry) => entry.category === filter.id).length;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={packageFilter === filter.id}
                  className={`filter-tab rounded-full px-4 py-2 text-sm ${
                    packageFilter === filter.id ? "bg-berry text-white" : "bg-blush text-berry"
                  }`}
                  onClick={() => setPackageFilter(filter.id)}
                >
                  {filter.label}
                  <sup className="filter-count ml-1">{count}</sup>
                </button>
              );
            })}
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePackages.map((entry, index) => (
              <article
                key={entry.id}
                className="card-enter lift flex h-full flex-col overflow-hidden border border-[#f0d5de] bg-white"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <button type="button" className="block w-full text-left" onClick={() => setDetail(entry)}>
                  <img src={entry.image} alt={entry.title} className="h-64 w-full object-cover" />
                  <div className="p-4">
                    <p className="text-xs text-deep-rose">{entry.origin === "enku" ? "Enku original" : "Curated box"}</p>
                    <h3 className="mt-1 font-display text-2xl text-berry">{entry.title}</h3>
                    <p className="mt-2 text-sm leading-6">{entry.blurb}</p>
                    <p className="mt-3 font-medium">{formatEtb(entry.price)}</p>
                  </div>
                </button>
                <div className="mt-auto px-4 pb-4">
                  <button
                    type="button"
                    className="w-full rounded-full bg-berry px-4 py-2 text-sm text-white"
                    onClick={() => {
                      store.setPackage(entry.id);
                      store.setStudioOpen(true);
                    }}
                  >
                    Add to {store.activeBox.recipient}&apos;s box
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="handmade" className="bg-white px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="text-sm text-deep-rose">Made by hand</p>
                <h2 className="mt-2 font-display text-5xl text-berry">Handmade gifts with a maker&apos;s hand</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6">
                  Crochet flowers, mini dolls, scarves, handmade earrings, and spa boxes from Ethiopian makers. Start with a handmade package, or tuck a single piece into a custom box.
                </p>
              </div>
              <button
                type="button"
                className="justify-self-start rounded-full bg-berry px-5 py-3 text-sm text-white lg:justify-self-end"
                onClick={() => {
                  setPackageFilter("handmade");
                  document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Shop handmade packages
              </button>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {packages
                .filter((entry) => entry.category === "handmade")
                .map((entry) => (
                  <article key={entry.id} className="lift overflow-hidden border border-[#f0d5de] bg-blush">
                    <img src={entry.image} alt={entry.title} className="h-56 w-full object-cover" />
                    <div className="p-4">
                      <h3 className="font-display text-2xl text-berry">{entry.title}</h3>
                      <p className="mt-2 text-sm leading-6">{entry.blurb}</p>
                      <p className="mt-3 text-sm font-medium">{formatEtb(entry.price)}</p>
                      <button
                        type="button"
                        className="mt-4 rounded-full bg-berry px-4 py-2 text-sm text-white"
                        onClick={() => {
                          store.setPackage(entry.id);
                          store.setStudioOpen(true);
                        }}
                      >
                        Add handmade box
                      </button>
                    </div>
                  </article>
                ))}
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {items
                .filter((entry) => entry.category === "handmade")
                .map((entry) => (
                  <article key={entry.id} className="lift flex h-full flex-col overflow-hidden border border-[#f0d5de] bg-white">
                    <img src={entry.image} alt={entry.title} className="h-40 w-full object-cover" />
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-xl text-berry">{entry.title}</h3>
                      <p className="mt-2 text-sm">{formatEtb(entry.price)}</p>
                      <button
                        type="button"
                        className="mt-auto rounded-full bg-berry px-4 py-2 text-sm text-white"
                        onClick={() => {
                          if (!store.activeBox.itemIds.includes(entry.id)) store.toggleItem(entry.id);
                          store.setStudioOpen(true);
                        }}
                      >
                        Add this piece
                      </button>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </section>

        <section id="build" className="bg-blush px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-5xl text-berry">Build your own package</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6">
              Metref Shamas candles, Sudoku, the coloring book and 24 color pencils, handmade earrings and artisan pieces, plus lip gloss, journals, tumblers, perfume, and chocolate. Everything you tap goes into the active recipient box.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {ITEM_FILTERS.map((filter) => {
                const count =
                  filter.id === "all"
                    ? items.length
                    : items.filter((entry) => entry.category === filter.id).length;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={itemFilter === filter.id}
                    className={`filter-tab rounded-full px-4 py-2 text-sm ${
                      itemFilter === filter.id ? "bg-berry text-white" : "bg-white text-berry"
                    }`}
                    onClick={() => setItemFilter(filter.id)}
                  >
                    {filter.label}
                    <sup className="filter-count ml-1">{count}</sup>
                  </button>
                );
              })}
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visibleItems.map((entry) => {
                const selected = store.activeBox.itemIds.includes(entry.id);
                return (
                  <article key={entry.id} className="lift flex h-full flex-col overflow-hidden border border-[#f0d5de] bg-white">
                    <button type="button" className="block w-full text-left" onClick={() => setDetail(entry)}>
                      <img src={entry.image} alt={entry.title} className="h-48 w-full object-cover" />
                      <div className="p-4">
                        {entry.vendor ? <p className="text-xs text-deep-rose">{entry.vendor}</p> : null}
                        <h3 className="font-display text-xl text-berry">{entry.title}</h3>
                        <p className="mt-2 text-sm leading-6">{entry.blurb}</p>
                        <p className="mt-3 text-sm font-medium">{formatEtb(entry.price)}</p>
                      </div>
                    </button>
                    <div className="mt-auto px-4 pb-4">
                      <button
                        type="button"
                        className={`w-full rounded-full px-4 py-2 text-sm ${
                          selected ? "bg-pink text-berry" : "bg-berry text-white"
                        }`}
                        onClick={() => {
                          store.toggleItem(entry.id);
                          store.setStudioOpen(true);
                        }}
                      >
                        {selected ? "In this box" : "Add piece"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="keepsakes" className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-display text-5xl text-berry">Keepsakes studio</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6">
            Design a postcard, a mini-magazine, or a video gift. Enku Gifts prints the paper pieces and tucks them into the box.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {(
              [
                ["magazine", "Mini-magazine"],
                ["postcard", "Postcard"],
                ["video", "Video gift"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`rounded-full px-4 py-2 text-sm ${keepsakeTab === id ? "bg-berry text-white" : "bg-blush text-berry"}`}
                onClick={() => setKeepsakeTab(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mt-8">
            {keepsakeTab === "magazine" ? <MagazineStudio /> : null}
            {keepsakeTab === "postcard" ? <PostcardStudio /> : null}
            {keepsakeTab === "video" ? <VideoStudio /> : null}
          </div>
        </section>

        <section id="about" className="bg-berry px-4 py-16 text-white">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-5xl">About Enku Gifts</h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-white/90">
                Enku Gifts is a gifting studio in Addis Ababa. We pack ready-made boxes, handmade pieces from local makers, and printed keepsakes so a gift feels personal from the first ribbon to the last note.
              </p>
              <button
                type="button"
                className="mt-6 rounded-full bg-white px-5 py-3 text-sm text-berry"
                onClick={() => setVendorOpen(true)}
              >
                Become a vendor
              </button>
            </div>
            <div className="bg-white p-4 text-ink">
              <img
                src="/images/ready-made/post-24-christmas-gift-box.jpg"
                alt="Enku Gifts wrapped Christmas gift box with a red ribbon"
                className="h-64 w-full object-cover"
              />
              <h3 className="mt-4 font-display text-3xl text-berry">Wrapped and ready to give</h3>
              <p className="mt-2 text-sm leading-6">
                Every Enku box is packed by hand, wrapped, and finished with a ribbon so it arrives ready to give.
              </p>
              <p className="mt-3 text-sm leading-6">
                Partner brand: Metref Shamas. Enku Gifts curates their candles inside our packages.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#f0d5de] px-4 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Wordmark />
          <p className="text-sm">Your trusted gifting partner · Addis Ababa delivery</p>
        </div>
      </footer>

      <ActiveBoxBar
        nextName={nextName}
        setNextName={setNextName}
        onSeal={() => {
          const sealed = store.sealActiveBox();
          if (sealed) setSealName(sealed.recipient);
        }}
      />

      {store.studioOpen ? <StudioDrawer /> : null}
      {store.cartOpen ? <CartDrawer onCheckout={() => { store.setCartOpen(false); store.setCheckoutOpen(true); }} /> : null}
      {store.checkoutOpen ? (
        <CheckoutModal
          orderId={orderId}
          onClose={() => {
            store.setCheckoutOpen(false);
            setOrderId(null);
          }}
          onPlaced={(id) => setOrderId(id)}
        />
      ) : null}
      {detail ? <DetailModal item={detail} onClose={() => setDetail(null)} /> : null}
      {vendorOpen ? <VendorModal onClose={() => setVendorOpen(false)} /> : null}
      {sealName ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-berry/40 p-4">
            <div className="seal-stage relative w-full max-w-md overflow-hidden bg-white p-8 text-center">
            <div className="pointer-events-none absolute left-6 top-6 h-3 w-3 rounded-full bg-rose" />
            <div className="pointer-events-none absolute right-8 top-10 h-2 w-2 rounded-full bg-pink" />
            <div className="pointer-events-none absolute bottom-10 left-10 h-2.5 w-2.5 rounded-full bg-deep-rose" />
            <div className="mx-auto flex h-28 w-28 items-center justify-center bg-pink">
              <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden>
                <rect x="10" y="26" width="44" height="28" rx="3" fill="#D96B90" />
                <rect x="28" y="26" width="8" height="28" fill="#5A1832" />
                <path d="M32 26c-10-14-22-8-22 0 0 6 9 7 22 0Z" fill="#5A1832" />
                <path d="M32 26c10-14 22-8 22 0 0 6-9 7-22 0Z" fill="#5A1832" />
                <circle cx="32" cy="25" r="4" fill="#F4B8CA" />
              </svg>
            </div>
            <div className="seal-ribbon mx-auto mt-4 h-2 w-24 origin-center bg-berry" />
            <h3 className="mt-5 font-display text-4xl text-berry">{sealName}&apos;s box is wrapped</h3>
            <p className="mt-3 text-sm">The ribbon is tied. You can start the next person whenever you are ready.</p>
            <button
              type="button"
              className="mt-6 rounded-full bg-berry px-5 py-3 text-sm text-white"
              onClick={() => setSealName(null)}
            >
              Keep gifting
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ActiveBoxBar({
  nextName,
  setNextName,
  onSeal,
}: {
  nextName: string;
  setNextName: (value: string) => void;
  onSeal: () => void;
}) {
  const store = useStore();
  const pack = packageById(store.activeBox.packageId);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#f0d5de] bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
        <button type="button" className="text-left" onClick={() => store.setStudioOpen(true)}>
          <p className="text-xs text-deep-rose">Active box</p>
          <p className="font-display text-xl text-berry">{store.activeBox.recipient}</p>
        </button>
        <p className="text-sm">
          {store.boxCount(store.activeBox)} {store.boxCount(store.activeBox) === 1 ? "piece" : "pieces"} · {formatEtb(store.boxTotal(store.activeBox))}
          {pack ? ` · ${pack.title}` : ""}
        </p>
        <div className="ml-auto flex flex-wrap gap-2">
          <input
            className="border border-[#f0d5de] px-3 py-2 text-sm"
            placeholder="Next person's name"
            value={nextName}
            onChange={(event) => setNextName(event.target.value)}
          />
          <button
            type="button"
            className="rounded-full border border-berry px-4 py-2 text-sm text-berry"
            onClick={() => {
              store.createBox(nextName || "New recipient");
              setNextName("");
            }}
          >
            + Build next person&apos;s box
          </button>
          <button
            type="button"
            className="rounded-full bg-berry px-4 py-2 text-sm text-white disabled:opacity-50"
            disabled={store.activeBox.sealed || store.boxCount(store.activeBox) === 0}
            onClick={onSeal}
          >
            Wrap & close {store.activeBox.recipient}&apos;s box
          </button>
        </div>
      </div>
    </div>
  );
}

function StudioDrawer() {
  const store = useStore();
  const box = store.activeBox;
  const pack = packageById(box.packageId);

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-ink/30">
      <aside className="h-full w-full max-w-md overflow-y-auto bg-white p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-3xl text-berry">Gift studio</h3>
          <button type="button" onClick={() => store.setStudioOpen(false)}>
            Close
          </button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {store.boxes.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className={`rounded-full px-3 py-1.5 text-sm ${entry.id === box.id ? "bg-berry text-white" : "bg-blush text-berry"}`}
              onClick={() => store.setActiveId(entry.id)}
            >
              {entry.recipient}
              {entry.sealed ? " · sealed" : ""}
            </button>
          ))}
        </div>
        <label className="mt-4 block text-sm">
          Recipient name
          <input
            className="mt-1 w-full border border-[#f0d5de] px-3 py-2"
            value={box.recipient}
            onChange={(event) => store.renameBox(box.id, event.target.value)}
          />
        </label>
        <div className="mt-5 space-y-3 text-sm">
          <p className="font-medium text-berry">Inside this box</p>
          {pack ? <p>Base: {pack.title}</p> : <p>No ready-made base yet. You can build from scratch.</p>}
          {box.itemIds.map((id) => (
            <p key={id}>{itemById(id)?.title}</p>
          ))}
          {box.keepsakes.map((keepsake) => (
            <div key={keepsake.id} className="flex items-center justify-between gap-3">
              <p>
                {keepsake.kind === "postcard"
                  ? "Printed postcard"
                  : keepsake.kind === "magazine"
                    ? "Printed mini-magazine"
                    : "Video gift + QR card"}
              </p>
              <button type="button" onClick={() => store.removeKeepsake(keepsake.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
        <fieldset className="mt-5">
          <legend className="text-sm font-medium text-berry">Wrap and ribbon</legend>
          <div className="mt-2 space-y-2">
            {WRAPS.map((wrap) => (
              <button
                key={wrap.id}
                type="button"
                className={`block w-full border px-3 py-2 text-left text-sm ${box.wrap === wrap.id ? "border-berry bg-blush" : "border-[#f0d5de]"}`}
                onClick={() => store.setWrap(wrap.id)}
              >
                {wrap.name} · {formatEtb(wrap.price)}
                <span className="mt-1 block text-ink/70">{wrap.note}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <label className="mt-4 block text-sm">
          Gift tag
          <input
            className="mt-1 w-full border border-[#f0d5de] px-3 py-2"
            value={box.tag}
            onChange={(event) => store.setTag(event.target.value)}
            placeholder="Happy birthday, with love"
          />
        </label>
        <p className="mt-5 font-medium">{formatEtb(store.boxTotal(box))}</p>
      </aside>
    </div>
  );
}

function CartDrawer({ onCheckout }: { onCheckout: () => void }) {
  const store = useStore();
  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-ink/30">
      <aside className="h-full w-full max-w-md overflow-y-auto bg-white p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-3xl text-berry">Your gift boxes</h3>
          <button type="button" onClick={() => store.setCartOpen(false)}>
            Close
          </button>
        </div>
        {store.sealedBoxes.length === 0 ? (
          <p className="mt-6 text-sm">Wrap and close a box to add it to the cart.</p>
        ) : (
          <div className="mt-6 space-y-4">
            {store.sealedBoxes.map((box) => (
              <details key={box.id} className="border border-[#f0d5de] p-4" open>
                <summary className="cursor-pointer font-display text-2xl text-berry">
                  {box.recipient} · {formatEtb(store.boxTotal(box))}
                </summary>
                <div className="mt-3 space-y-1 text-sm">
                  {box.packageId ? <p>{packageById(box.packageId)?.title}</p> : null}
                  {box.itemIds.map((id) => (
                    <p key={id}>{itemById(id)?.title}</p>
                  ))}
                  {box.keepsakes.map((keepsake) => (
                    <p key={keepsake.id}>
                      {keepsake.kind === "magazine"
                        ? "Printed mini-magazine, tucked into the box"
                        : keepsake.kind === "postcard"
                          ? "Printed postcard"
                          : "Video gift"}
                    </p>
                  ))}
                  <p>Wrap: {wrapById(box.wrap).name}</p>
                  {box.tag ? <p>Tag: {box.tag}</p> : null}
                </div>
                <div className="mt-3 flex gap-3 text-sm">
                  <button type="button" onClick={() => store.unsealBox(box.id)}>
                    Edit box
                  </button>
                  <button type="button" onClick={() => store.removeBox(box.id)}>
                    Remove
                  </button>
                </div>
              </details>
            ))}
          </div>
        )}
        <p className="mt-6 font-medium">Total {formatEtb(store.cartTotal)}</p>
        <button
          type="button"
          className="mt-4 w-full rounded-full bg-berry px-4 py-3 text-sm text-white disabled:opacity-50"
          disabled={store.sealedBoxes.length === 0}
          onClick={onCheckout}
        >
          Checkout
        </button>
      </aside>
    </div>
  );
}

function CheckoutModal({
  orderId,
  onClose,
  onPlaced,
}: {
  orderId: string | null;
  onClose: () => void;
  onPlaced: (id: string) => void;
}) {
  const store = useStore();
  const [step, setStep] = useState(1);
  const [payError, setPayError] = useState("");
  const [details, setDetails] = useState<CheckoutDetails>({
    name: "",
    phone: "",
    neighborhood: "Bole",
    address: "",
    date: "",
    payment: "telebirr",
    screenshotName: "",
  });

  const payTo =
    details.payment === "telebirr"
      ? {
          title: "Telebirr",
          lines: [
            "Shalom — 0978787990",
            "Send the gift total on Telebirr, then upload the payment screenshot.",
          ],
        }
      : {
          title: "CBE Birr / CBE transfer",
          lines: [
            "Shalom — 0978787990",
            "Send the gift total by CBE Birr or CBE transfer, then upload the payment screenshot.",
          ],
        };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-3xl text-berry">{orderId ? "Order confirmed" : "Checkout"}</h3>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
        {orderId ? (
          <div className="mt-5 space-y-4">
            <div className="bg-blush px-4 py-5 text-center">
              <p className="font-display text-3xl leading-tight text-berry">
                Payment Screenshot Verified — Approved & Order Confirmed
              </p>
            </div>
            <div className="space-y-2 text-sm">
              <p>Thank you, {details.name || "friend"}. Your Enku order {orderId} is confirmed.</p>
              <p>
                We will deliver {store.sealedBoxes.length} gift box{store.sealedBoxes.length === 1 ? "" : "es"} in {details.neighborhood} on {details.date || "your chosen day"}.
              </p>
              <p>
                Paid with {details.payment === "telebirr" ? "Telebirr" : "CBE bank transfer"}. Receipt: {details.screenshotName}.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            <p className="text-sm">Step {step} of 3</p>
            {step === 1 ? (
              <>
                <input className="w-full border border-[#f0d5de] px-3 py-2" placeholder="Full name" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} />
                <input className="w-full border border-[#f0d5de] px-3 py-2" placeholder="Phone" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} />
                <select className="w-full border border-[#f0d5de] px-3 py-2" value={details.neighborhood} onChange={(e) => setDetails({ ...details, neighborhood: e.target.value })}>
                  {["Bole", "Kazanchis", "Piassa", "CMC", "Sarbet", "Gerji", "Ayat"].map((place) => (
                    <option key={place}>{place}</option>
                  ))}
                </select>
                <input className="w-full border border-[#f0d5de] px-3 py-2" placeholder="Street or landmark" value={details.address} onChange={(e) => setDetails({ ...details, address: e.target.value })} />
                <input className="w-full border border-[#f0d5de] px-3 py-2" type="date" value={details.date} onChange={(e) => setDetails({ ...details, date: e.target.value })} />
              </>
            ) : null}
            {step === 2 ? (
              <>
                <div className="flex flex-wrap gap-2">
                  {(["telebirr", "cbe"] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      className={`rounded-full px-4 py-2 text-sm ${details.payment === method ? "bg-berry text-white" : "bg-blush text-berry"}`}
                      onClick={() => setDetails({ ...details, payment: method })}
                    >
                      {method === "telebirr" ? "Telebirr" : "CBE bank transfer"}
                    </button>
                  ))}
                </div>
                <div className="border border-[#f0d5de] bg-blush p-4 text-sm">
                  <p className="font-medium text-berry">{payTo.title} details</p>
                  {payTo.lines.map((line) => (
                    <p key={line} className="mt-1">{line}</p>
                  ))}
                  <p className="mt-2 font-medium">Amount due: {formatEtb(store.cartTotal)}</p>
                </div>
                <label className="block text-sm">
                  Upload payment screenshot
                  <input
                    className="mt-2 block w-full text-sm"
                    type="file"
                    accept="image/*"
                    onChange={(event) => {
                      setPayError("");
                      setDetails({ ...details, screenshotName: event.target.files?.[0]?.name ?? "" });
                    }}
                  />
                </label>
                <button
                  type="button"
                  className="rounded-full border border-berry px-4 py-2 text-sm text-berry"
                  onClick={() => {
                    setPayError("");
                    setDetails({ ...details, screenshotName: "sample-enku-receipt.jpg" });
                  }}
                >
                  Use sample receipt for demo
                </button>
                {details.screenshotName ? (
                  <div className="border border-[#f0d5de] bg-white p-3 text-sm">
                    <p className="font-medium text-berry">Receipt attached</p>
                    <p className="mt-1">{details.screenshotName}</p>
                    <p className="mt-1">
                      {details.payment === "telebirr" ? "Telebirr" : "CBE"} · {formatEtb(store.cartTotal)}
                    </p>
                  </div>
                ) : null}
                {payError ? <p className="text-sm text-berry">{payError}</p> : null}
              </>
            ) : null}
            {step === 3 ? (
              <div className="space-y-2 text-sm">
                <p>{store.sealedBoxes.length} sealed boxes</p>
                <p>Deliver to {details.neighborhood}, {details.address || "address to confirm"}</p>
                <p>Pay with {details.payment === "telebirr" ? "Telebirr" : "CBE bank transfer"}</p>
                <p>Receipt: {details.screenshotName}</p>
                <p>Total {formatEtb(store.cartTotal)}</p>
              </div>
            ) : null}
            <div className="flex justify-between">
              <button type="button" className="text-sm" onClick={() => setStep((value) => Math.max(1, value - 1))}>
                Back
              </button>
              {step < 3 ? (
                <button
                  type="button"
                  className="rounded-full bg-berry px-4 py-2 text-sm text-white"
                  onClick={() => {
                    if (step === 2 && !details.screenshotName) {
                      setPayError("Upload a payment screenshot, or use the sample receipt for the demo.");
                      return;
                    }
                    setStep((value) => value + 1);
                  }}
                >
                  Continue
                </button>
              ) : (
                <button
                  type="button"
                  className="rounded-full bg-berry px-4 py-2 text-sm text-white"
                  onClick={() => onPlaced(`ENKU-${Math.floor(1000 + Math.random() * 9000)}`)}
                >
                  Submit payment screenshot
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DetailModal({ item, onClose }: { item: ReadyPackage | ShopItem; onClose: () => void }) {
  const gallery = "gallery" in item && item.gallery ? item.gallery : [item.image];
  const [current, setCurrent] = useState(gallery[0]);
  const inside = "inside" in item ? item.inside : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
      <div className="grid max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-white md:grid-cols-2">
        <div>
          <img src={current} alt={item.title} className="h-80 w-full object-cover" />
          {gallery.length > 1 ? (
            <div className="flex gap-2 p-3">
              {gallery.map((src) => (
                <button key={src} type="button" onClick={() => setCurrent(src)}>
                  <img src={src} alt="" className="h-14 w-14 object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <div className="p-5">
          <button type="button" className="text-sm" onClick={onClose}>
            Close
          </button>
          <h3 className="mt-3 font-display text-3xl text-berry">{item.title}</h3>
          <p className="mt-3 text-sm leading-6">{item.blurb}</p>
          <p className="mt-3 font-medium">{formatEtb(item.price)}</p>
          {inside ? (
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
              {inside.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function VendorModal({ onClose }: { onClose: () => void }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
      <div className="w-full max-w-md bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-3xl text-berry">Become a vendor</h3>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
        {sent ? (
          <p className="mt-4 text-sm">Thank you. Enku Gifts will write back about your pieces.</p>
        ) : (
          <form
            className="mt-4 space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <input required className="w-full border border-[#f0d5de] px-3 py-2" placeholder="Your name or studio" />
            <input required className="w-full border border-[#f0d5de] px-3 py-2" placeholder="Phone or Telegram" />
            <textarea required className="min-h-24 w-full border border-[#f0d5de] px-3 py-2" placeholder="What do you make?" />
            <button type="submit" className="rounded-full bg-berry px-4 py-2 text-sm text-white">
              Send vendor note
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
