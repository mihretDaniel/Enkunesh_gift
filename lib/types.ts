export type PackageCategory = "cultural" | "women" | "men" | "moms" | "handmade";

export type ItemCategory =
  | "candles"
  | "books"
  | "handmade"
  | "cultural"
  | "goodies";

export type WrapId = "wine" | "basket" | "linen";

export type PostcardFont = "script" | "editorial" | "sans" | "retro";
export type PostcardLayout = "scallop" | "postage" | "airmail" | "polaroid" | "coquette";

export type MagazineTemplate = "cover" | "scrapbook" | "polaroid" | "bestie";
export type MagazineFont = "editorial" | "retro" | "script" | "sans";

export type VideoTheme = "confetti" | "candlelight" | "gold" | "lovenote";

export type StickerId =
  | "bow"
  | "heart"
  | "sparkle"
  | "washi"
  | "stamp"
  | "star"
  | "flower";

export type PlacedSticker = {
  id: string;
  kind: StickerId;
  x: number;
  y: number;
};

export type ReadyPackage = {
  id: string;
  title: string;
  category: PackageCategory;
  price: number;
  image: string;
  gallery?: string[];
  blurb: string;
  inside: string[];
  origin: "enku" | "curated";
  justLanded?: boolean;
};

export type ShopItem = {
  id: string;
  title: string;
  category: ItemCategory;
  price: number;
  image: string;
  gallery?: string[];
  blurb: string;
  vendor?: string;
  vendorNote?: string;
};

export type PostcardKeepsake = {
  id: string;
  kind: "postcard";
  price: number;
  to: string;
  from: string;
  message: string;
  font: PostcardFont;
  layout: PostcardLayout;
  color: string;
  stickers: PlacedSticker[];
};

export type MagazineKeepsake = {
  id: string;
  kind: "magazine";
  price: number;
  template: MagazineTemplate;
  font: MagazineFont;
  coverTitle: string;
  headline: string;
  pullQuote: string;
  story: string;
  photo: string;
  stickers: PlacedSticker[];
};

export type VideoKeepsake = {
  id: string;
  kind: "video";
  price: number;
  recipient: string;
  teaser: string;
  theme: VideoTheme;
  videoUrl: string;
  demo: boolean;
  telegramHandle: string;
  revealAt: string;
  qrCard: boolean;
  telegramDelivery: boolean;
};

export type Keepsake = PostcardKeepsake | MagazineKeepsake | VideoKeepsake;

export type GiftBox = {
  id: string;
  recipient: string;
  packageId: string | null;
  itemIds: string[];
  keepsakes: Keepsake[];
  wrap: WrapId;
  tag: string;
  sealed: boolean;
};

export type CheckoutDetails = {
  name: string;
  phone: string;
  neighborhood: string;
  address: string;
  date: string;
  payment: "telebirr" | "cbe";
  screenshotName: string;
};
