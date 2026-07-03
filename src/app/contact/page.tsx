"use client";

import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import FAQ from "@/components/FAQ";

export default function Contact() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden pt-24 pb-20">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-on-tertiary-container/5 blur-[120px] rounded-full" />

      {/* Hero Header */}
      <section className="text-center max-w-4xl mx-auto px-margin-mobile mb-16 space-y-4">
        <span className="font-label-caps text-secondary tracking-[0.2em] uppercase text-xs font-bold block">
          AVSM CHANNELS
        </span>
        <h1 className="font-display-hero text-3xl md:text-5xl text-white font-extrabold uppercase leading-tight">
          GET IN <span className="luxury-gradient-text">TOUCH</span>
        </h1>
        <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
          Contact our office or submit an online request for building structural layouts and gaming console bookings.
        </p>
      </section>

      {/* Core details & Form Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative z-10 mb-24">
        
        {/* Left Side: Contact Channels & Map */}
        <div className="space-y-8">
          <div className="luxury-glass p-8 rounded-3xl border border-white/10 space-y-6">
            <h3 className="font-display-hero text-lg md:text-xl font-bold text-white uppercase">
              Corporate Office Coordinates
            </h3>
            
            <div className="space-y-6 font-body-md text-sm text-on-surface-variant">
              <div className="flex gap-4 items-start">
                <Phone className="text-secondary w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold font-subhead-lg text-xs uppercase tracking-wider">Call Coordinates</h4>
                  <a href="tel:+919361704416" className="hover:text-white transition-colors block mt-1">+91 93617 04416</a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Mail className="text-secondary w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold font-subhead-lg text-xs uppercase tracking-wider">Email Channels</h4>
                  <a href="mailto:info@avsmgroups.com" className="hover:text-white transition-colors block mt-1">info@avsmgroups.com</a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <MapPin className="text-secondary w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold font-subhead-lg text-xs uppercase tracking-wider">Office Location</h4>
                  <span className="block mt-1 leading-relaxed">
                    M90, TNHB Colony, Stage 2,
                    <br />
                    Tirunelveli - 627011, Tamil Nadu
                  </span>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Trigger */}
            <div className="pt-4">
              <a
                href="https://wa.me/919361704416?text=Hi%20AVSM%20Groups,%20I%20would%20like%20to%20know%20more%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 bg-[#25D366] text-white font-extrabold rounded-2xl uppercase tracking-wider text-xs shadow-lg hover:bg-[#128C7E] transition-all"
              >
                <MessageCircle size={18} />
                DIRECT CHAT ON WHATSAPP
              </a>
            </div>
          </div>

          {/* Maps Iframe */}
          <div className="w-full aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.025400583226!2d77.7289808!3d8.7188737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0411edb5a452ef%3A0xc3f8e43ff43cd6c9!2sTirunelveli%2C+Tamil+Nadu+627011!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="AVSM Groups Location Office Map"
            />
          </div>
        </div>

        {/* Right Side: Consultation Enquiry Form */}
        <div>
          <EnquiryForm defaultService="Construction" accent="gold" />
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-12 relative z-10 border-t border-white/5 pt-20">
        <div className="text-center mb-16 space-y-2">
          <h2 className="font-display-hero text-xl md:text-3xl font-extrabold uppercase text-white">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-on-surface-variant text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            Quick responses to common queries regarding material testing and booking layouts.
          </p>
        </div>
        <FAQ />
      </section>
    </main>
  );
}
