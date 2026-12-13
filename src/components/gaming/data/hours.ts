export interface TimeSlotOption {
  value: string;
  label: string;
  minutesFromMidnight: number;
}

export const VENUE_HOURS = {
  opensLabel: "9:00 AM",
  closesLabel: "11:00 PM",
  display: "9:00 AM – 11:00 PM",
  opensMinutes: 9 * 60,
  closesMinutes: 23 * 60,
} as const;

export const GAMING_CONTACT = {
  phoneDisplay: "+91 93617 04416",
  phoneHref: "tel:+919361704416",
  whatsappBaseUrl: "https://wa.me/919361704416",
} as const;

export const TIME_SLOTS: readonly TimeSlotOption[] = [
  { value: "09:00 AM", label: "09:00 AM", minutesFromMidnight: 9 * 60 },
  { value: "10:00 AM", label: "10:00 AM", minutesFromMidnight: 10 * 60 },
  { value: "11:00 AM", label: "11:00 AM", minutesFromMidnight: 11 * 60 },
  { value: "12:00 PM", label: "12:00 PM", minutesFromMidnight: 12 * 60 },
  { value: "01:00 PM", label: "01:00 PM", minutesFromMidnight: 13 * 60 },
  { value: "02:00 PM", label: "02:00 PM", minutesFromMidnight: 14 * 60 },
  { value: "03:00 PM", label: "03:00 PM", minutesFromMidnight: 15 * 60 },
  { value: "04:00 PM", label: "04:00 PM", minutesFromMidnight: 16 * 60 },
  { value: "05:00 PM", label: "05:00 PM", minutesFromMidnight: 17 * 60 },
  { value: "06:00 PM", label: "06:00 PM", minutesFromMidnight: 18 * 60 },
  { value: "07:00 PM", label: "07:00 PM", minutesFromMidnight: 19 * 60 },
  { value: "08:00 PM", label: "08:00 PM", minutesFromMidnight: 20 * 60 },
  { value: "09:00 PM", label: "09:00 PM", minutesFromMidnight: 21 * 60 },
  { value: "10:00 PM", label: "10:00 PM", minutesFromMidnight: 22 * 60 },
] as const;
