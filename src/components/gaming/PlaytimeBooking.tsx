"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, Check, Copy, ExternalLink } from "lucide-react";
import styles from "@/app/gaming/gaming.module.css";
import { GAMING_CONTACT, TIME_SLOTS, VENUE_HOURS } from "./data/hours";
import {
  CONSOLE_SETUPS,
  getSetupById,
  lookupSetupRate,
  type SetupId,
} from "./data/pricing";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  getLocalDateString,
  getMaxBookingDateString,
  isTimeSlotExpired,
  normalizeIndianMobile,
  validateAllBookingFields,
  validateBookingDate,
  validateCustomerName,
  validateTimeSlot,
  type BookingErrors,
  type BookingFormValues,
} from "./bookingUtils";

interface PlaytimeBookingProps {
  selectedSetupId: SetupId;
  selectionVersion: number;
}

type LaunchState = "idle" | "opened" | "blocked";

export default function PlaytimeBooking({
  selectedSetupId,
  selectionVersion,
}: PlaytimeBookingProps) {
  const [values, setValues] = useState<BookingFormValues>(() => {
    const initialSetup = getSetupById(selectedSetupId);
    return {
      name: "",
      mobile: "",
      setup: initialSetup.id,
      players: 1,
      duration: initialSetup.durations[0],
      date: "",
      timeSlot: "",
    };
  });

  const [errors, setErrors] = useState<BookingErrors>({});
  const [setupChangeNotice, setSetupChangeNotice] = useState<string>("");
  const [launchState, setLaunchState] = useState<LaunchState>("idle");
  const [preparedMessage, setPreparedMessage] = useState<string>("");
  const [preparedUrl, setPreparedUrl] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [isCooldown, setIsCooldown] = useState<boolean>(false);
  const [nowDate, setNowDate] = useState<Date>(() => new Date());

  const cooldownRef = useRef<boolean>(false);
  const cooldownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const mobileRef = useRef<HTMLInputElement>(null);
  const setupRef = useRef<HTMLSelectElement>(null);
  const playersRef = useRef<HTMLSelectElement>(null);
  const durationRef = useRef<HTMLSelectElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const timeSlotRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    setNowDate(new Date());
    const interval = setInterval(() => setNowDate(new Date()), 60_000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (cooldownTimerRef.current) {
        clearTimeout(cooldownTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (selectionVersion === 0) return;
    handleSetupChange(selectedSetupId);
    setLaunchState("idle");
    cooldownRef.current = false;
    setIsCooldown(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSetupId, selectionVersion]);

  const activeSetup = getSetupById(values.setup);
  const playerOptions = Array.from(
    { length: activeSetup.maxPlayers },
    (_, i) => i + 1
  );
  const minDateStr = getLocalDateString(nowDate);
  const maxDateStr = getMaxBookingDateString(nowDate);
  const liveRate = lookupSetupRate(
    values.setup,
    values.players,
    values.duration
  );

  function handleSetupChange(nextSetupId: SetupId) {
    const nextSetup = getSetupById(nextSetupId);
    const changes: string[] = [];

    let nextPlayers = values.players;
    if (nextPlayers > nextSetup.maxPlayers) {
      nextPlayers = 1;
      changes.push(
        `Number of Players reset to 1 (maximum ${nextSetup.maxPlayers} for ${nextSetup.name})`
      );
    }

    let nextDuration = values.duration;
    if (!nextSetup.durations.includes(nextDuration)) {
      nextDuration = nextSetup.durations[0];
      changes.push(`Duration set to ${nextDuration} for ${nextSetup.name}`);
    }

    setValues((prev) => ({
      ...prev,
      setup: nextSetup.id,
      players: nextPlayers,
      duration: nextDuration,
    }));

    setErrors((prev) => {
      const next = { ...prev };
      delete next.setup;
      delete next.players;
      delete next.duration;
      return next;
    });

    setSetupChangeNotice(changes.join(". "));
  }

  function validateSingleField(field: keyof BookingFormValues, nextValues: BookingFormValues) {
    const currentNow = new Date();
    setNowDate(currentNow);
    let fieldError: string | null = null;

    switch (field) {
      case "name":
        fieldError = validateCustomerName(nextValues.name);
        break;
      case "mobile":
        fieldError = normalizeIndianMobile(nextValues.mobile)
          ? null
          : "Enter a valid 10-digit Indian mobile number starting with 6–9.";
        break;
      case "date":
        fieldError = validateBookingDate(nextValues.date, currentNow);
        break;
      case "timeSlot":
        fieldError = validateTimeSlot(
          nextValues.timeSlot,
          nextValues.date,
          currentNow
        );
        break;
      default: {
        const all = validateAllBookingFields(nextValues, currentNow);
        fieldError = all[field] ?? null;
      }
    }

    setErrors((prev) => {
      const next = { ...prev };
      if (fieldError) {
        next[field] = fieldError;
      } else {
        delete next[field];
      }
      return next;
    });
  }

  function focusFirstInvalidField(validationErrors: BookingErrors) {
    const order: Array<{
      key: keyof BookingFormValues;
      focus: () => void;
    }> = [
      { key: "name", focus: () => nameRef.current?.focus() },
      { key: "mobile", focus: () => mobileRef.current?.focus() },
      { key: "setup", focus: () => setupRef.current?.focus() },
      { key: "players", focus: () => playersRef.current?.focus() },
      { key: "duration", focus: () => durationRef.current?.focus() },
      { key: "date", focus: () => dateRef.current?.focus() },
      { key: "timeSlot", focus: () => timeSlotRef.current?.focus() },
    ];

    for (const item of order) {
      if (validationErrors[item.key]) {
        item.focus();
        break;
      }
    }
  }

  function handleDateChange(nextDate: string) {
    const currentNow = new Date();
    setNowDate(currentNow);
    let nextTimeSlot = values.timeSlot;
    if (nextTimeSlot) {
      const slotObj = TIME_SLOTS.find((s) => s.value === nextTimeSlot);
      if (slotObj && isTimeSlotExpired(slotObj, nextDate, currentNow)) {
        nextTimeSlot = "";
      }
    }
    const nextValues = { ...values, date: nextDate, timeSlot: nextTimeSlot };
    setValues(nextValues);
    if (errors.date) {
      validateSingleField("date", nextValues);
    }
    if (values.timeSlot && !nextTimeSlot) {
      setErrors((prev) => ({
        ...prev,
        timeSlot: "Previous time slot has passed today. Select a later slot.",
      }));
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (cooldownRef.current || isCooldown) return;

    const currentNow = new Date();
    setNowDate(currentNow);
    const validationErrors = validateAllBookingFields(values, currentNow);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstInvalidField(validationErrors);
      return;
    }

    setErrors({});
    const message = buildWhatsAppMessage(values);
    const url = buildWhatsAppUrl(message);

    setPreparedMessage(message);
    setPreparedUrl(url);
    setCopied(false);

    // Synchronous guard + 3-second double-click protection
    cooldownRef.current = true;
    setIsCooldown(true);
    if (cooldownTimerRef.current) {
      clearTimeout(cooldownTimerRef.current);
    }
    cooldownTimerRef.current = setTimeout(() => {
      cooldownRef.current = false;
      setIsCooldown(false);
    }, 3000);

    // Must be called synchronously inside the click/submit handler
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (!popup || popup.closed || typeof popup.closed === "undefined") {
      setLaunchState("blocked");
    } else {
      setLaunchState("opened");
    }
  }

  async function handleCopyMessage() {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function handleEditDetails() {
    setLaunchState("idle");
    cooldownRef.current = false;
    setIsCooldown(false);
    if (cooldownTimerRef.current) {
      clearTimeout(cooldownTimerRef.current);
    }
  }

  const errorCount = Object.keys(errors).length;

  return (
    <section
      id="book-playtime"
      className={styles.sectionNight}
      aria-labelledby="booking-heading"
    >
      <div className={styles.container}>
        <div className="max-w-3xl mx-auto">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowMarker} aria-hidden="true" />
              SLOT ENQUIRY
            </span>
            <h2 id="booking-heading" className={styles.sectionTitle}>
              BOOK YOUR PLAYTIME
            </h2>
            <p className={styles.sectionIntro}>
              Choose your console setup, preferred date, and an open time slot (
              {VENUE_HOURS.display}). Submitting sends your enquiry text to AVSM
              Gaming Arena on WhatsApp.
            </p>
          </div>

          {launchState === "opened" && (
            <div
              role="status"
              aria-live="polite"
              className={`${styles.statusPanel} space-y-4`}
            >
              <h3 className={styles.cardTitle}>
                Almost done: send your message on WhatsApp.
              </h3>
              <p className={styles.bodyText}>
                WhatsApp should now be open with your enquiry filled in. Press{" "}
                <strong className="text-[var(--ga-text)]">Send</strong> to
                deliver it to AVSM Gaming Arena. Your enquiry has not been sent
                until you do, and your slot is not reserved until the arena
                confirms it on WhatsApp.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={preparedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimary}
                >
                  Open WhatsApp again
                  <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className={styles.btnSecondary}
                >
                  {copied ? (
                    <>
                      <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
                      Copy message
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleEditDetails}
                  className={styles.linkTertiary}
                >
                  Edit details
                </button>
              </div>
            </div>
          )}

          {launchState === "blocked" && (
            <div
              role="status"
              aria-live="polite"
              className={`${styles.warningPanel} space-y-4`}
            >
              <h3 className={styles.cardTitle}>
                Your browser blocked the new WhatsApp tab.
              </h3>
              <p className={styles.bodyText}>
                Use the button below to open WhatsApp directly, or copy your
                prepared message and send it to {GAMING_CONTACT.phoneDisplay}. Your enquiry
                has not been sent until you send it on WhatsApp.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={preparedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimary}
                >
                  Open WhatsApp
                  <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className={styles.btnSecondary}
                >
                  {copied ? (
                    <>
                      <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
                      Copy message
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleEditDetails}
                  className={styles.linkTertiary}
                >
                  Edit details
                </button>
              </div>
            </div>
          )}

          {launchState === "idle" && (
            <form
              onSubmit={handleSubmit}
              noValidate
              className={`${styles.panel} p-6 md:p-8 space-y-6`}
            >
              <div aria-live="polite" className="sr-only">
                {errorCount > 0
                  ? `${errorCount} field${errorCount > 1 ? "s need" : " needs"} attention.`
                  : setupChangeNotice}
              </div>

              {setupChangeNotice && (
                <p className={styles.helperText} role="status" aria-live="polite">
                  {setupChangeNotice}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Customer Name */}
                <div>
                  <label htmlFor="ga-name" className={styles.fieldLabel}>
                    Customer Name
                  </label>
                  <input
                    ref={nameRef}
                    id="ga-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => {
                      const next = { ...values, name: e.target.value };
                      setValues(next);
                      if (errors.name) validateSingleField("name", next);
                    }}
                    onBlur={() => validateSingleField("name", values)}
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "ga-name-error" : undefined}
                    className={`${styles.input} ${
                      errors.name ? styles.inputError : ""
                    }`}
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p id="ga-name-error" className={styles.errorText}>
                      <AlertCircle
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 mt-0.5"
                      />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="ga-mobile" className={styles.fieldLabel}>
                    Mobile Number
                  </label>
                  <input
                    ref={mobileRef}
                    id="ga-mobile"
                    name="mobile"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.mobile}
                    onChange={(e) => {
                      const next = { ...values, mobile: e.target.value };
                      setValues(next);
                      if (errors.mobile) validateSingleField("mobile", next);
                    }}
                    onBlur={() => validateSingleField("mobile", values)}
                    aria-invalid={errors.mobile ? "true" : undefined}
                    aria-describedby={
                      errors.mobile ? "ga-mobile-error" : "ga-mobile-hint"
                    }
                    className={`${styles.input} ${
                      errors.mobile ? styles.inputError : ""
                    }`}
                    placeholder={GAMING_CONTACT.phoneDisplay}
                  />
                  <p id="ga-mobile-hint" className={styles.helperText}>
                    10-digit Indian mobile number (optional +91 or 0 prefix).
                  </p>
                  {errors.mobile && (
                    <p id="ga-mobile-error" className={styles.errorText}>
                      <AlertCircle
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 mt-0.5"
                      />
                      <span>{errors.mobile}</span>
                    </p>
                  )}
                </div>

                {/* Select Setup */}
                <div>
                  <label htmlFor="ga-setup" className={styles.fieldLabel}>
                    Select Setup
                  </label>
                  <select
                    ref={setupRef}
                    id="ga-setup"
                    name="setup"
                    value={values.setup}
                    onChange={(e) => handleSetupChange(e.target.value as SetupId)}
                    aria-invalid={errors.setup ? "true" : undefined}
                    aria-describedby={errors.setup ? "ga-setup-error" : undefined}
                    className={`${styles.select} ${
                      errors.setup ? styles.inputError : ""
                    }`}
                  >
                    {CONSOLE_SETUPS.map((setup) => (
                      <option key={setup.id} value={setup.id}>
                        {setup.name}
                      </option>
                    ))}
                  </select>
                  {errors.setup && (
                    <p id="ga-setup-error" className={styles.errorText}>
                      <AlertCircle
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 mt-0.5"
                      />
                      <span>{errors.setup}</span>
                    </p>
                  )}
                </div>

                {/* Number of Players */}
                <div>
                  <label htmlFor="ga-players" className={styles.fieldLabel}>
                    Number of Players
                  </label>
                  <select
                    ref={playersRef}
                    id="ga-players"
                    name="players"
                    value={values.players}
                    onChange={(e) => {
                      const next = {
                        ...values,
                        players: Number(e.target.value),
                      };
                      setValues(next);
                      if (errors.players) validateSingleField("players", next);
                    }}
                    onBlur={() => validateSingleField("players", values)}
                    aria-invalid={errors.players ? "true" : undefined}
                    aria-describedby={
                      errors.players ? "ga-players-error" : undefined
                    }
                    className={`${styles.select} ${
                      errors.players ? styles.inputError : ""
                    }`}
                  >
                    {playerOptions.map((count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? "Player" : "Players"}
                      </option>
                    ))}
                  </select>
                  {errors.players && (
                    <p id="ga-players-error" className={styles.errorText}>
                      <AlertCircle
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 mt-0.5"
                      />
                      <span>{errors.players}</span>
                    </p>
                  )}
                </div>

                {/* Duration */}
                <div>
                  <label htmlFor="ga-duration" className={styles.fieldLabel}>
                    Duration
                  </label>
                  <select
                    ref={durationRef}
                    id="ga-duration"
                    name="duration"
                    value={values.duration}
                    onChange={(e) => {
                      const next = { ...values, duration: e.target.value };
                      setValues(next);
                      if (errors.duration) validateSingleField("duration", next);
                    }}
                    onBlur={() => validateSingleField("duration", values)}
                    aria-invalid={errors.duration ? "true" : undefined}
                    aria-describedby={
                      errors.duration ? "ga-duration-error" : undefined
                    }
                    className={`${styles.select} ${
                      errors.duration ? styles.inputError : ""
                    }`}
                  >
                    {activeSetup.durations.map((dur) => (
                      <option key={dur} value={dur}>
                        {dur}
                      </option>
                    ))}
                  </select>
                  {liveRate && (
                    <p className={styles.helperText}>
                      Selected session rate:{" "}
                      <span className={`text-[var(--ga-cyan)] font-semibold ${styles.tabular}`}>
                        {liveRate}
                      </span>{" "}
                      ({values.duration})
                    </p>
                  )}
                  {errors.duration && (
                    <p id="ga-duration-error" className={styles.errorText}>
                      <AlertCircle
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 mt-0.5"
                      />
                      <span>{errors.duration}</span>
                    </p>
                  )}
                </div>

                {/* Date */}
                <div>
                  <label htmlFor="ga-date" className={styles.fieldLabel}>
                    Date
                  </label>
                  <input
                    ref={dateRef}
                    id="ga-date"
                    name="date"
                    type="date"
                    min={minDateStr}
                    max={maxDateStr}
                    value={values.date}
                    onChange={(e) => handleDateChange(e.target.value)}
                    onBlur={() => validateSingleField("date", values)}
                    aria-invalid={errors.date ? "true" : undefined}
                    aria-describedby={errors.date ? "ga-date-error" : undefined}
                    className={`${styles.input} ${
                      errors.date ? styles.inputError : ""
                    }`}
                  />
                  {errors.date && (
                    <p id="ga-date-error" className={styles.errorText}>
                      <AlertCircle
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 mt-0.5"
                      />
                      <span>{errors.date}</span>
                    </p>
                  )}
                </div>

                {/* Time Slot (full width on desktop) */}
                <div className="md:col-span-2">
                  <label htmlFor="ga-slot" className={styles.fieldLabel}>
                    Time Slot ({VENUE_HOURS.display})
                  </label>
                  <select
                    ref={timeSlotRef}
                    id="ga-slot"
                    name="timeSlot"
                    value={values.timeSlot}
                    onChange={(e) => {
                      const next = { ...values, timeSlot: e.target.value };
                      setValues(next);
                      if (errors.timeSlot) validateSingleField("timeSlot", next);
                    }}
                    onBlur={() => validateSingleField("timeSlot", values)}
                    aria-invalid={errors.timeSlot ? "true" : undefined}
                    aria-describedby={
                      errors.timeSlot ? "ga-slot-error" : undefined
                    }
                    className={`${styles.select} ${
                      errors.timeSlot ? styles.inputError : ""
                    }`}
                  >
                    <option value="">Select a time slot</option>
                    {TIME_SLOTS.map((slot) => {
                      const expired = isTimeSlotExpired(
                        slot,
                        values.date,
                        nowDate
                      );
                      return (
                        <option
                          key={slot.value}
                          value={slot.value}
                          disabled={expired}
                        >
                          {slot.label}
                          {expired ? " (Passed today)" : ""}
                        </option>
                      );
                    })}
                  </select>
                  {errors.timeSlot && (
                    <p id="ga-slot-error" className={styles.errorText}>
                      <AlertCircle
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 mt-0.5"
                      />
                      <span>{errors.timeSlot}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  disabled={isCooldown}
                  className={`${styles.btnPrimary} w-full`}
                >
                  BOOK NOW
                </button>
                <p className={`${styles.smallText} text-center`}>
                  This opens WhatsApp with your enquiry ready to send.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
