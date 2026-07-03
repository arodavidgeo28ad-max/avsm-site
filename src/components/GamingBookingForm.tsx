"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { MessageSquare, CheckCircle, Gamepad2 } from "lucide-react";

// Form validation schema
const bookingSchema = zod.object({
  name: zod.string().min(2, { message: "Name must be at least 2 characters" }),
  phone: zod
    .string()
    .regex(/^[6-9]\d{9}$/, { message: "Please enter a valid 10-digit Indian phone number" }),
  console: zod.enum(["PS2 Classic", "PS4 Driving Simulator", "PS4 Next Gen Fun", "PS5 Premium Arena"]),
  players: zod.enum(["1 Player", "2 Players", "3 Players", "4 Players"]),
  duration: zod.enum(["30 Minutes", "60 Minutes", "2 Hours", "3 Hours"]),
  date: zod.string().min(1, { message: "Please select a date" }),
  timeSlot: zod.string().min(1, { message: "Please select a time slot" }),
});

type BookingFormData = zod.infer<typeof bookingSchema>;

export default function GamingBookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<BookingFormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      console: "PS5 Premium Arena",
      players: "1 Player",
      duration: "60 Minutes",
    },
  });

  const onSubmit = (data: BookingFormData) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setSubmittedData(data);
        setIsSubmitted(true);
        reset();
        resolve();
      }, 1000);
    });
  };

  const getWhatsAppLink = () => {
    if (!submittedData) return "#";
    const text = `*AVSM Gaming Arena Slot Booking*\n\n` +
      `*Name:* ${submittedData.name}\n` +
      `*Phone:* ${submittedData.phone}\n` +
      `*Console:* ${submittedData.console}\n` +
      `*Players:* ${submittedData.players}\n` +
      `*Duration:* ${submittedData.duration}\n` +
      `*Date:* ${submittedData.date}\n` +
      `*Time:* ${submittedData.timeSlot}`;
    return `https://wa.me/919361704416?text=${encodeURIComponent(text)}`;
  };

  if (isSubmitted && submittedData) {
    return (
      <div className="luxury-glass p-8 rounded-3xl border border-white/10 text-center max-w-lg mx-auto space-y-6 shadow-2xl shadow-tertiary/20">
        <div className="flex justify-center">
          <CheckCircle className="w-16 h-16 text-tertiary-fixed-dim animate-pulse" />
        </div>
        <h3 className="font-display-hero text-2xl font-bold text-white uppercase italic tracking-wider">
          Playtime Requested!
        </h3>
        <p className="font-body-md text-on-surface-variant text-sm leading-relaxed">
          Your reservation request has been processed. Chat with us on WhatsApp to lock in your console slot instantly!
        </p>
        <div className="p-4 bg-white/5 rounded-xl text-left text-xs text-on-surface-variant space-y-2 border border-white/5">
          <p><strong>Console:</strong> {submittedData.console}</p>
          <p><strong>Players:</strong> {submittedData.players} ({submittedData.duration})</p>
          <p><strong>Date & Time:</strong> {submittedData.date} @ {submittedData.timeSlot}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#128C7E] transition-all text-sm w-full"
          >
            <MessageSquare size={18} />
            CONFIRM ON WHATSAPP
          </a>
          <button
            onClick={() => setIsSubmitted(false)}
            className="px-6 py-3 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-all text-sm w-full"
          >
            BOOK ANOTHER
          </button>
        </div>
      </div>
    );
  }

  const timeSlots = [
    "10:00 AM",
    "11:30 AM",
    "01:00 PM",
    "02:30 PM",
    "04:00 PM",
    "05:30 PM",
    "07:00 PM",
    "08:30 PM",
  ];

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="luxury-glass p-6 md:p-10 rounded-3xl border border-white/10 max-w-xl mx-auto space-y-6 shadow-2xl"
    >
      <div className="space-y-2 text-center md:text-left">
        <h3 className="font-display-hero text-xl md:text-2xl font-extrabold text-white uppercase italic tracking-wide bg-gradient-to-r from-on-tertiary-container to-secondary bg-clip-text text-transparent">
          BOOK YOUR PLAYTIME
        </h3>
        <p className="text-on-surface-variant text-xs md:text-sm">
          Reserve your preferred console and timing slot below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="space-y-1">
          <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
            Your Name
          </label>
          <input
            {...register("name")}
            type="text"
            className={`w-full bg-white/5 border ${
              errors.name ? "border-error" : "border-white/10"
            } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:border-on-tertiary-container focus:ring-2 focus:ring-on-tertiary-container/20`}
            placeholder="Gamer Name"
          />
          {errors.name && <p className="text-error text-[10px] mt-1 font-semibold">{errors.name.message}</p>}
        </div>

        {/* Phone */}
        <div className="space-y-1">
          <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
            Mobile Number
          </label>
          <input
            {...register("phone")}
            type="tel"
            className={`w-full bg-white/5 border ${
              errors.phone ? "border-error" : "border-white/10"
            } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:border-on-tertiary-container focus:ring-2 focus:ring-on-tertiary-container/20`}
            placeholder="9876543210"
          />
          {errors.phone && <p className="text-error text-[10px] mt-1 font-semibold">{errors.phone.message}</p>}
        </div>
      </div>

      {/* Setup Choice */}
      <div className="space-y-1">
        <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
          Select Weapon / Setup
        </label>
        <select
          {...register("console")}
          className={`w-full bg-surface-container border ${
            errors.console ? "border-error" : "border-white/10"
          } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:border-on-tertiary-container focus:ring-2 focus:ring-on-tertiary-container/20`}
        >
          <option value="PS5 Premium Arena">PS5 Premium Arena (Fifa 24 / FC 26)</option>
          <option value="PS4 Next Gen Fun">PS4 Next Gen Fun (Multiplayer Combos)</option>
          <option value="PS4 Driving Simulator">PS4 Driving Simulator (Cockpit Rig)</option>
          <option value="PS2 Classic">PS2 Classic (Retro Leagues)</option>
        </select>
        {errors.console && <p className="text-error text-[10px] mt-1 font-semibold">{errors.console.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Players */}
        <div className="space-y-1">
          <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
            Players
          </label>
          <select
            {...register("players")}
            className={`w-full bg-surface-container border ${
              errors.players ? "border-error" : "border-white/10"
            } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:border-on-tertiary-container focus:ring-2 focus:ring-on-tertiary-container/20`}
          >
            <option value="1 Player">1 Player (Solo)</option>
            <option value="2 Players">2 Players (1v1 / Tag Team)</option>
            <option value="3 Players">3 Players</option>
            <option value="4 Players">4 Players (Squad / 2v2)</option>
          </select>
          {errors.players && <p className="text-error text-[10px] mt-1 font-semibold">{errors.players.message}</p>}
        </div>

        {/* Duration */}
        <div className="space-y-1">
          <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
            Duration
          </label>
          <select
            {...register("duration")}
            className={`w-full bg-surface-container border ${
              errors.duration ? "border-error" : "border-white/10"
            } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:border-on-tertiary-container focus:ring-2 focus:ring-on-tertiary-container/20`}
          >
            <option value="30 Minutes">30 Minutes</option>
            <option value="60 Minutes">60 Minutes (1 Hour)</option>
            <option value="2 Hours">2 Hours</option>
            <option value="3 Hours">3 Hours</option>
          </select>
          {errors.duration && <p className="text-error text-[10px] mt-1 font-semibold">{errors.duration.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Date */}
        <div className="space-y-1">
          <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
            Date
          </label>
          <input
            {...register("date")}
            type="date"
            className={`w-full bg-white/5 border ${
              errors.date ? "border-error" : "border-white/10"
            } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:border-on-tertiary-container focus:ring-2 focus:ring-on-tertiary-container/20`}
          />
          {errors.date && <p className="text-error text-[10px] mt-1 font-semibold">{errors.date.message}</p>}
        </div>

        {/* Time Slot */}
        <div className="space-y-1">
          <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
            Time Slot
          </label>
          <select
            {...register("timeSlot")}
            className={`w-full bg-surface-container border ${
              errors.timeSlot ? "border-error" : "border-white/10"
            } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:border-on-tertiary-container focus:ring-2 focus:ring-on-tertiary-container/20`}
          >
            <option value="">Select Time Slot</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.timeSlot && <p className="text-error text-[10px] mt-1 font-semibold">{errors.timeSlot.message}</p>}
        </div>
      </div>

      {/* Action Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold uppercase tracking-wider text-xs transition-all cursor-pointer gaming-gradient gaming-glow text-white disabled:opacity-50 hover:scale-[1.01]"
      >
        {isSubmitting ? (
          <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            RESERVE CONSOLE
            <Gamepad2 size={16} />
          </>
        )}
      </button>
    </form>
  );
}
