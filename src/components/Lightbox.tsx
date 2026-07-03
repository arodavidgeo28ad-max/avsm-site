"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  images: { src: string; alt: string }[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  // Add keydown listener to support keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    // Disable background scrolling when modal is open
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex flex-col justify-between p-4 md:p-8"
      >
        {/* Top Control Bar */}
        <div className="flex justify-between items-center text-white z-10">
          <div className="text-xs font-label-caps tracking-widest text-on-surface-variant font-semibold">
            {currentIndex + 1} / {images.length}
          </div>
          <button
            onClick={onClose}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center transition-all cursor-pointer focus:outline-none"
            aria-label="Close image gallery"
          >
            <X size={20} />
          </button>
        </div>

        {/* Core Showcase */}
        <div className="relative flex-grow flex items-center justify-center">
          {/* Previous Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-2 md:left-8 w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center transition-all cursor-pointer text-white focus:outline-none z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Current Image Wrapper */}
          <div className="relative w-full max-w-5xl h-[70vh] md:h-[80vh] flex items-center justify-center">
            <motion.div
              key={currentIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full h-full"
            >
              <Image
                src={images[currentIndex].src}
                alt={images[currentIndex].alt}
                fill
                sizes="(max-w-768px) 100vw, (max-w-1200px) 80vw, 1200px"
                className="object-contain"
                priority
              />
            </motion.div>
          </div>

          {/* Next Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-2 md:right-8 w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center transition-all cursor-pointer text-white focus:outline-none z-10"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Footer Details */}
        <div className="text-center text-white py-4 max-w-2xl mx-auto z-10">
          <motion.p
            key={currentIndex}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-sm font-subhead-lg text-on-surface tracking-wide uppercase font-semibold"
          >
            {images[currentIndex].alt}
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
