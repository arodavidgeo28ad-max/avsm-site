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

export interface ConsoleSetup {
  id: SetupId;
  name: string;
  categoryLabel: string;
  specsLine: string;
  imageTodo: string;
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
    imageTodo: "TODO: Add real venue photo of PS2 setup",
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
    imageTodo: "TODO: Add real venue photo of PS4 Driving Simulator cockpit",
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
    imageTodo: "TODO: Add real venue photo of PS4 Multiplayer station",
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
    imageTodo: "TODO: Add real venue photo of PS5 Pro Multiplayer station",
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
