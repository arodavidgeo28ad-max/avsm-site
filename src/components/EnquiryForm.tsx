"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { MessageSquare, CheckCircle, Send } from "lucide-react";

// Form validation schema
const enquirySchema = zod.object({
  name: zod.string().min(2, { message: "Name must be at least 2 characters" }),
  phone: zod
    .string()
    .regex(/^[6-9]\d{9}$/, { message: "Please enter a valid 10-digit Indian phone number" }),
  email: zod.string().email({ message: "Please enter a valid email address" }),
  service: zod.enum(["Construction", "Material Supply", "Real Estate", "Renovation"]),
  location: zod.string().min(2, { message: "Location/City is required" }),
  message: zod.string().min(10, { message: "Message must be at least 10 characters long" }),
});

type EnquiryFormData = zod.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  defaultService?: "Construction" | "Material Supply" | "Real Estate" | "Renovation";
  accent?: "gold" | "purple";
}

export default function EnquiryForm({ defaultService = "Construction", accent = "gold" }: EnquiryFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<EnquiryFormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      service: defaultService,
    },
  });

  const onSubmit = (data: EnquiryFormData) => {
    // Simulate database submission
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
    const text = `*AVSM Groups Enquiry Form*\n\n` +
      `*Name:* ${submittedData.name}\n` +
      `*Phone:* ${submittedData.phone}\n` +
      `*Email:* ${submittedData.email}\n` +
      `*Service:* ${submittedData.service}\n` +
      `*Location:* ${submittedData.location}\n` +
      `*Details:* ${submittedData.message}`;
    return `https://wa.me/919361704416?text=${encodeURIComponent(text)}`;
  };

  const accentBorder = accent === "gold" ? "focus:border-secondary focus:ring-secondary/20" : "focus:border-on-tertiary-container focus:ring-on-tertiary-container/20";
  const accentButton = accent === "gold" ? "bg-secondary text-primary-container hover:shadow-secondary/20" : "bg-on-tertiary-container text-white hover:shadow-on-tertiary-container/20";
  const accentText = accent === "gold" ? "text-secondary" : "text-on-tertiary-container";

  if (isSubmitted && submittedData) {
    return (
      <div className="luxury-glass p-8 rounded-3xl border border-white/10 text-center max-w-lg mx-auto space-y-6">
        <div className="flex justify-center">
          <CheckCircle className={`w-16 h-16 ${accentText} animate-bounce`} />
        </div>
        <h3 className="font-display-hero text-2xl font-bold text-white uppercase">Enquiry Submitted!</h3>
        <p className="font-body-md text-on-surface-variant text-sm leading-relaxed">
          Thank you for reaching out to AVSM Groups. Our representative will contact you within 24 hours.
        </p>
        <div className="p-4 bg-white/5 rounded-xl text-left text-xs text-on-surface-variant space-y-2 border border-white/5">
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Phone:</strong> {submittedData.phone}</p>
          <p><strong>Service:</strong> {submittedData.service}</p>
          <p><strong>Location:</strong> {submittedData.location}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#128C7E] transition-all text-sm w-full"
          >
            <MessageSquare size={18} />
            CHAT ON WHATSAPP
          </a>
          <button
            onClick={() => setIsSubmitted(false)}
            className="px-6 py-3 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-all text-sm w-full"
          >
            NEW ENQUIRY
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="luxury-glass p-6 md:p-10 rounded-3xl border border-white/10 max-w-xl mx-auto space-y-6"
    >
      <div className="space-y-2 text-center md:text-left">
        <h3 className="font-display-hero text-xl md:text-2xl font-bold text-white uppercase">
          Request A Consultation
        </h3>
        <p className="text-on-surface-variant text-xs md:text-sm">
          Submit details below for quick quotes and estimates.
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
            } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:ring-2 focus:ring-opacity-20 ${accentBorder}`}
            placeholder="John Doe"
          />
          {errors.name && <p className="text-error text-[10px] mt-1 font-semibold">{errors.name.message}</p>}
        </div>

        {/* Phone */}
        <div className="space-y-1">
          <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
            Phone Number
          </label>
          <input
            {...register("phone")}
            type="tel"
            className={`w-full bg-white/5 border ${
              errors.phone ? "border-error" : "border-white/10"
            } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:ring-2 focus:ring-opacity-20 ${accentBorder}`}
            placeholder="9876543210"
          />
          {errors.phone && <p className="text-error text-[10px] mt-1 font-semibold">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Email */}
        <div className="space-y-1">
          <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
            Email Address
          </label>
          <input
            {...register("email")}
            type="email"
            className={`w-full bg-white/5 border ${
              errors.email ? "border-error" : "border-white/10"
            } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:ring-2 focus:ring-opacity-20 ${accentBorder}`}
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-error text-[10px] mt-1 font-semibold">{errors.email.message}</p>}
        </div>

        {/* Location */}
        <div className="space-y-1">
          <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
            Location / City
          </label>
          <input
            {...register("location")}
            type="text"
            className={`w-full bg-white/5 border ${
              errors.location ? "border-error" : "border-white/10"
            } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:ring-2 focus:ring-opacity-20 ${accentBorder}`}
            placeholder="Tirunelveli, Tamil Nadu"
          />
          {errors.location && <p className="text-error text-[10px] mt-1 font-semibold">{errors.location.message}</p>}
        </div>
      </div>

      {/* Service Dropdown */}
      <div className="space-y-1">
        <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
          Select Service Division
        </label>
        <select
          {...register("service")}
          className={`w-full bg-surface-container border ${
            errors.service ? "border-error" : "border-white/10"
          } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:ring-2 focus:ring-opacity-20 ${accentBorder}`}
        >
          <option value="Construction">AVSM Construction & Real Estate</option>
          <option value="Material Supply">AVSM Material Supply</option>
          <option value="Real Estate">Real Estate Advisory (Plots)</option>
          <option value="Renovation">Renovation & Interior Planning</option>
        </select>
        {errors.service && <p className="text-error text-[10px] mt-1 font-semibold">{errors.service.message}</p>}
      </div>

      {/* Message Description */}
      <div className="space-y-1">
        <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest font-semibold">
          Tell us about your requirements
        </label>
        <textarea
          {...register("message")}
          rows={4}
          className={`w-full bg-white/5 border ${
            errors.message ? "border-error" : "border-white/10"
          } rounded-xl px-4 py-3 outline-none text-white text-sm transition-all focus:ring-2 focus:ring-opacity-20 ${accentBorder} resize-none`}
          placeholder="Please describe details such as house size, material quantities, plot dimensions, etc."
        />
        {errors.message && <p className="text-error text-[10px] mt-1 font-semibold">{errors.message.message}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold uppercase tracking-wider text-xs transition-all cursor-pointer ${accentButton} disabled:opacity-50 hover:scale-[1.01]`}
      >
        {isSubmitting ? (
          <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            SUBMIT ENQUIRY
            <Send size={14} />
          </>
        )}
      </button>
    </form>
  );
}
