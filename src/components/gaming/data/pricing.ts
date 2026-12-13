export type SetupId =
  | "ps2"
  | "ps4-simulator"
  | "ps4-multiplayer"
  | "ps5-multiplayer";

export interface PricingTier {
  label: string;
  duration: string;
  players: number;
  price: string;
}

export interface SetupImage {
  webpSrc: string;
  jpgSrc: string;
  width: number;
  height: number;
  alt: string;
}

export interface ConsoleSetup {
  id: SetupId;
  name: string;
  categoryLabel: string;
  specsLine: string;
  image: SetupImage;
  mode: "duration" | "multiplayer";
  durations: readonly string[];
  maxPlayers: number;
  tiers: readonly PricingTier[];
}

export const CONSOLE_SETUPS: readonly ConsoleSetup[] = [
  {
    id: "ps2",
    name: "PS2",
    categoryLabel: "Classic Games",
    specsLine: "1 Player · 30 / 60 Minutes",
    image: {
      webpSrc: "/images/gaming/ps2-setup.webp",
      jpgSrc: "/images/gaming/ps2-setup.jpg",
      width: 552,
      height: 362,
      alt: "Black Sony PlayStation 2 console with a wired DualShock 2 controller",
    },
    mode: "duration",
    durations: ["30 Minutes", "60 Minutes"],
    maxPlayers: 1,
    tiers: [
      { label: "30 Minutes", duration: "30 Minutes", players: 1, price: "₹20" },
      { label: "60 Minutes", duration: "60 Minutes", players: 1, price: "₹30" },
    ],
  },
  {
    id: "ps4-simulator",
    name: "PS4 Driving Simulator",
    categoryLabel: "Driving Simulator",
    specsLine: "1 Player · 30 / 60 Minutes",
    image: {
      webpSrc: "/images/gaming/ps4-car-simulator.webp",
      jpgSrc: "/images/gaming/ps4-car-simulator.jpg",
      width: 447,
      height: 447,
      alt: "Black racing simulator cockpit with bucket seat, steering wheel, pedals, and curved display showing a driving game",
    },
    mode: "duration",
    durations: ["30 Minutes", "60 Minutes"],
    maxPlayers: 1,
    tiers: [
      { label: "30 Minutes", duration: "30 Minutes", players: 1, price: "₹100" },
      { label: "60 Minutes", duration: "60 Minutes", players: 1, price: "₹150" },
    ],
  },
  {
    id: "ps4-multiplayer",
    name: "PS4 Multiplayer",
    categoryLabel: "PS4 Games",
    specsLine: "1–4 Persons · 60 Mins.",
    image: {
      webpSrc: "/images/gaming/ps4-setup.webp",
      jpgSrc: "/images/gaming/ps4-setup.jpg",
      width: 599,
      height: 511,
      alt: "Black Sony PlayStation 4 console with a DualShock 4 wireless controller",
    },
    mode: "multiplayer",
    durations: ["60 Mins."],
    maxPlayers: 4,
    tiers: [
      { label: "1 Person (60 Mins.)", duration: "60 Mins.", players: 1, price: "₹80" },
      { label: "2 Persons (60 Mins.)", duration: "60 Mins.", players: 2, price: "₹150" },
      { label: "3 Persons (60 Mins.)", duration: "60 Mins.", players: 3, price: "₹180" },
      { label: "4 Persons (60 Mins.)", duration: "60 Mins.", players: 4, price: "₹200" },
    ],
  },
  {
    id: "ps5-multiplayer",
    name: "PS5 Pro Multiplayer",
    categoryLabel: "PS5 Games",
    specsLine: "1–4 Persons · 60 Mins.",
    image: {
      webpSrc: "/images/gaming/ps5-setup.webp",
      jpgSrc: "/images/gaming/ps5-setup.jpg",
      width: 225,
      height: 225,
      alt: "White and black Sony PlayStation 5 console standing next to a DualSense wireless controller",
    },
    mode: "multiplayer",
    durations: ["60 Mins."],
    maxPlayers: 4,
    tiers: [
      { label: "1 Person (60 Mins.)", duration: "60 Mins.", players: 1, price: "₹110" },
      { label: "2 Persons (60 Mins.)", duration: "60 Mins.", players: 2, price: "₹200" },
      { label: "3 Persons (60 Mins.)", duration: "60 Mins.", players: 3, price: "₹225" },
      { label: "4 Persons (60 Mins.)", duration: "60 Mins.", players: 4, price: "₹250" },
    ],
  },
] as const;

export function getSetupById(id: SetupId): ConsoleSetup {
  return CONSOLE_SETUPS.find((s) => s.id === id) ?? CONSOLE_SETUPS[0];
}

export function lookupSetupRate(
  setupId: SetupId,
  players: number,
  duration: string
): string | null {
  const setup = CONSOLE_SETUPS.find((s) => s.id === setupId);
  if (!setup) return null;
  const tier = setup.tiers.find(
    (t) => t.players === players && t.duration === duration
  );
  return tier ? tier.price : null;
}
