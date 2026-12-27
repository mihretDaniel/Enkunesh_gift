"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { itemById, KEEPSAKE_PRICES, packageById, wrapById } from "./catalog";
import type { GiftBox, Keepsake, WrapId } from "./types";

const STORAGE_KEY = "enku-gifts-boxes-v1";

type StoreValue = {
  boxes: GiftBox[];
  activeId: string;
  activeBox: GiftBox;
  cartOpen: boolean;
  checkoutOpen: boolean;
  studioOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  setStudioOpen: (open: boolean) => void;
  setActiveId: (id: string) => void;
  createBox: (recipient: string) => void;
  renameBox: (id: string, recipient: string) => void;
  setPackage: (packageId: string | null) => void;
  toggleItem: (itemId: string) => void;
  addKeepsake: (keepsake: Keepsake) => void;
  removeKeepsake: (keepsakeId: string) => void;
  setWrap: (wrap: WrapId) => void;
  setTag: (tag: string) => void;
  sealActiveBox: () => GiftBox | null;
  unsealBox: (id: string) => void;
  removeBox: (id: string) => void;
  boxTotal: (box: GiftBox) => number;
  boxCount: (box: GiftBox) => number;
  sealedBoxes: GiftBox[];
  openBoxes: GiftBox[];
  cartTotal: number;
};

const StoreContext = createContext<StoreValue | null>(null);

let boxSerial = 0;

function newBox(recipient: string, id?: string): GiftBox {
  boxSerial += 1;
  return {
    id: id ?? `box-${boxSerial}`,
    recipient,
    packageId: null,
    itemIds: [],
    keepsakes: [],
    wrap: "wine",
    tag: "",
    sealed: false,
  };
}

export function boxTotal(box: GiftBox) {
  const pack = packageById(box.packageId);
  const items = box.itemIds.reduce((sum, id) => sum + (itemById(id)?.price ?? 0), 0);
  const keeps = box.keepsakes.reduce((sum, keepsake) => sum + keepsake.price, 0);
  const wrap = wrapById(box.wrap).price;
  return (pack?.price ?? 0) + items + keeps + wrap;
}

export function boxCount(box: GiftBox) {
  return (box.packageId ? 1 : 0) + box.itemIds.length + box.keepsakes.length;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const starter = useMemo(() => newBox("Someone special", "box-starter"), []);
  const [boxes, setBoxes] = useState<GiftBox[]>([starter]);
  const [activeId, setActiveId] = useState(starter.id);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { boxes: GiftBox[]; activeId: string };
        if (parsed.boxes?.length) {
          setBoxes(parsed.boxes);
          setActiveId(parsed.activeId || parsed.boxes[0].id);
        }
      }
    } catch {
      /* keep starter box */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ boxes, activeId }));
  }, [boxes, activeId, ready]);

  const activeBox = boxes.find((box) => box.id === activeId) ?? boxes[0];

  function updateActive(mutator: (box: GiftBox) => GiftBox) {
    setBoxes((current) =>
      current.map((box) => (box.id === activeBox.id && !box.sealed ? mutator(box) : box)),
    );
  }

  const value: StoreValue = {
    boxes,
    activeId: activeBox.id,
    activeBox,
    cartOpen,
    checkoutOpen,
    studioOpen,
    setCartOpen,
    setCheckoutOpen,
    setStudioOpen,
    setActiveId,
    createBox: (recipient) => {
      const box = newBox(recipient.trim() || "New recipient");
      setBoxes((current) => [...current, box]);
      setActiveId(box.id);
      setStudioOpen(true);
    },
    renameBox: (id, recipient) => {
      setBoxes((current) =>
        current.map((box) => (box.id === id ? { ...box, recipient } : box)),
      );
    },
    setPackage: (packageId) => updateActive((box) => ({ ...box, packageId })),
    toggleItem: (itemId) =>
      updateActive((box) => ({
        ...box,
        itemIds: box.itemIds.includes(itemId)
          ? box.itemIds.filter((id) => id !== itemId)
          : [...box.itemIds, itemId],
      })),
    addKeepsake: (keepsake) =>
      updateActive((box) => ({ ...box, keepsakes: [...box.keepsakes, keepsake] })),
    removeKeepsake: (keepsakeId) =>
      updateActive((box) => ({
        ...box,
        keepsakes: box.keepsakes.filter((entry) => entry.id !== keepsakeId),
      })),
    setWrap: (wrap) => updateActive((box) => ({ ...box, wrap })),
    setTag: (tag) => updateActive((box) => ({ ...box, tag })),
    sealActiveBox: () => {
      if (activeBox.sealed || boxCount(activeBox) === 0) return null;
      const sealed = { ...activeBox, sealed: true };
      setBoxes((current) => {
        const next = current.map((box) => (box.id === sealed.id ? sealed : box));
        const open = next.find((box) => !box.sealed);
        if (open) {
          setActiveId(open.id);
          return next;
        }
        const fresh = newBox("New recipient");
        setActiveId(fresh.id);
        return [...next, fresh];
      });
      return sealed;
    },
    unsealBox: (id) => {
      setBoxes((current) =>
        current.map((box) => (box.id === id ? { ...box, sealed: false } : box)),
      );
      setActiveId(id);
    },
    removeBox: (id) => {
      setBoxes((current) => {
        const next = current.filter((box) => box.id !== id);
        if (next.length === 0) {
          const fresh = newBox("Someone special");
          setActiveId(fresh.id);
          return [fresh];
        }
        if (id === activeId) setActiveId(next[0].id);
        return next;
      });
    },
    boxTotal,
    boxCount,
    sealedBoxes: boxes.filter((box) => box.sealed),
    openBoxes: boxes.filter((box) => !box.sealed),
    cartTotal: boxes.filter((box) => box.sealed).reduce((sum, box) => sum + boxTotal(box), 0),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}

export { KEEPSAKE_PRICES };
