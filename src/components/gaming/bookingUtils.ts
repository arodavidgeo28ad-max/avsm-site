import { GAMING_CONTACT, TIME_SLOTS, type TimeSlotOption } from "./data/hours";
import { getSetupById, lookupSetupRate, type SetupId } from "./data/pricing";

export interface BookingFormValues {
  name: string;
  mobile: string;
  setup: SetupId;
  players: number;
  duration: string;
  date: string;
  timeSlot: string;
}

export type BookingErrors = Partial<Record<keyof BookingFormValues, string>>;

const NAME_PATTERN = /^[A-Za-z .'-]{2,60}$/;
const MOBILE_DIGITS_PATTERN = /^[6-9]\d{9}$/;

export function sanitizeFieldValue(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]+/g, " ").replace(/\s+/g, " ").trim();
}

export function validateCustomerName(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return "Enter your name (2 to 60 characters).";
  if (trimmed.length < 2 || trimmed.length > 60) {
    return "Name must be between 2 and 60 characters.";
  }
  if (!NAME_PATTERN.test(trimmed) || !/[A-Za-z]{2,}|[A-Za-z].*[A-Za-z]/.test(trimmed)) {
    return "Use letters, spaces, dots, hyphens, or apostrophes only.";
  }
  return null;
}

export function normalizeIndianMobile(raw: string): string | null {
  const cleaned = raw.trim().replace(/[\s()-]/g, "");
  let digits = cleaned;

  if (digits.startsWith("+91")) {
    digits = digits.slice(3);
  } else if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (!MOBILE_DIGITS_PATTERN.test(digits)) {
    return null;
  }

  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export function getLocalDateString(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getMaxBookingDateString(now: Date = new Date()): string {
  const max = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 60);
  return getLocalDateString(max);
}

export function validateBookingDate(dateStr: string, now: Date = new Date()): string | null {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return "Select a valid date.";
  }
  const todayStr = getLocalDateString(now);
  const maxStr = getMaxBookingDateString(now);

  if (dateStr < todayStr) {
    return "Date cannot be in the past.";
  }
  if (dateStr > maxStr) {
    return "Select a date within the next 60 days.";
  }
  return null;
}

export function isTimeSlotExpired(
  slot: TimeSlotOption,
  dateStr: string,
  now: Date = new Date()
): boolean {
  if (!dateStr || dateStr !== getLocalDateString(now)) {
    return false;
  }
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return slot.minutesFromMidnight <= currentMinutes;
}

export function validateTimeSlot(
  slotValue: string,
  dateStr: string,
  now: Date = new Date()
): string | null {
  if (!slotValue) {
    return "Select a time slot.";
  }
  const slot = TIME_SLOTS.find((s) => s.value === slotValue);
  if (!slot) {
    return "Select a valid opening-hours time slot.";
  }
  if (isTimeSlotExpired(slot, dateStr, now)) {
    return "That time slot has already passed today. Choose a later slot.";
  }
  return null;
}

export function validateAllBookingFields(
  values: BookingFormValues,
  now: Date = new Date()
): BookingErrors {
  const errors: BookingErrors = {};
  const setup = getSetupById(values.setup);

  const nameErr = validateCustomerName(values.name);
  if (nameErr) errors.name = nameErr;

  if (!normalizeIndianMobile(values.mobile)) {
    errors.mobile =
      "Enter a valid 10-digit Indian mobile number starting with 6–9.";
  }

  if (!setup) {
    errors.setup = "Select a console setup.";
  }

  if (values.players < 1 || values.players > setup.maxPlayers) {
    errors.players = `Select between 1 and ${setup.maxPlayers} player${
      setup.maxPlayers > 1 ? "s" : ""
    } for ${setup.name}.`;
  }

  if (!setup.durations.includes(values.duration)) {
    errors.duration = `Select an available duration for ${setup.name}.`;
  }

  const dateErr = validateBookingDate(values.date, now);
  if (dateErr) errors.date = dateErr;

  const slotErr = validateTimeSlot(values.timeSlot, values.date, now);
  if (slotErr) errors.timeSlot = slotErr;

  return errors;
}

export function formatDisplayDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return sanitizeFieldValue(dateStr);
  const dt = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(dt);
}

export function buildWhatsAppMessage(values: BookingFormValues): string {
  const setup = getSetupById(values.setup);
  const safeName = sanitizeFieldValue(values.name);
  const normalizedMobile = normalizeIndianMobile(values.mobile) ?? sanitizeFieldValue(values.mobile);
  const safeDuration = sanitizeFieldValue(values.duration);
  const safeDate = formatDisplayDate(values.date);
  const safeSlot = sanitizeFieldValue(values.timeSlot);
  const rate = lookupSetupRate(values.setup, values.players, values.duration);

  const lines = [
    "Hello AVSM Gaming Arena, I would like to enquire about a playtime slot.",
    "",
    `Name: ${safeName}`,
    `Mobile: ${normalizedMobile}`,
    `Setup: ${setup.name}`,
    `Players: ${values.players}`,
    `Duration: ${safeDuration}`,
  ];

  if (rate) {
    lines.push(`Rate: ${rate}`);
  }

  lines.push(
    `Date: ${safeDate}`,
    `Time slot: ${safeSlot}`,
    "",
    "Please let me know if this slot is available. Thank you."
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `${GAMING_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
