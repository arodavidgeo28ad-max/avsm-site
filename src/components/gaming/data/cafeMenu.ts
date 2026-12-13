export interface CafeMenuItem {
  name: string;
  price: string;
}

export interface CafeMenuCategory {
  id: string;
  name: string;
  items: readonly CafeMenuItem[];
}

export const CAFE_CATEGORIES: readonly CafeMenuCategory[] = [
  {
    id: "popcorn",
    name: "Popcorn",
    items: [{ name: "Popcorn", price: "₹20" }],
  },
  {
    id: "beverages",
    name: "Beverages",
    items: [{ name: "Water Bottle", price: "₹10" }],
  },
  {
    id: "chips-snacks",
    name: "Chips & Snacks",
    items: [
      { name: "Lays & Too Yumm", price: "₹45 / ₹55" },
      { name: "Bingo / Kurkure", price: "₹25" },
    ],
  },
  {
    id: "fries",
    name: "Fries",
    items: [{ name: "French Fries", price: "₹80" }],
  },
  {
    id: "instant-noodles",
    name: "Instant Noodles",
    items: [
      { name: "Top Ramen", price: "₹25" },
      { name: "Yippee Noodles", price: "₹25" },
      { name: "Maggi Noodles", price: "₹30" },
    ],
  },
  {
    id: "cup-noodles",
    name: "Cup Noodles",
    items: [
      { name: "Veg Manchow Cup", price: "₹50" },
      { name: "Chicken Cup Noodles", price: "₹60" },
      { name: "Masala Cup Noodles", price: "₹50" },
    ],
  },
  {
    id: "cheese-specials",
    name: "Cheese Specials",
    items: [
      { name: "Cheese Maggi", price: "₹50" },
      { name: "Cheese Pasta", price: "₹60" },
    ],
  },
  {
    id: "soup",
    name: "Soup",
    items: [{ name: "Veg Soup", price: "₹15" }],
  },
] as const;
