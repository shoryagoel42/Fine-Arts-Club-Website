"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  src: string;
  title: string;
  artist: string;
  medium: string;
  description: string;
}

const slides: Slide[] = [
  {
    src: "/images/art_vibrant_oil.png",
    title: "Vibrant Echoes",
    artist: "Aarav Mehta (Y22)",
    medium: "Oil on Canvas",
    description: "An exploration of emotional intensity and raw texture through dynamic brushstrokes.",
  },
  {
    src: "/images/art_charcoal_sketch.png",
    title: "Whispering Stones",
    artist: "Sneha Iyer (Y23)",
    medium: "Charcoal Sketch",
    description: "Capturing the architectural heritage and deep, intricate stone carvings of Indian temples.",
  },
  {
    src: "/images/art_clay_sculpture.png",
    title: "Form in Motion",
    artist: "Rohan Sharma (Y21)",
    medium: "Clay Sculpture",
    description: "A modern abstract study of the human form, focusing on posture, motion, and balance.",
  },
  {
    src: "/images/art_digital_landscape.png",
    title: "Antaral",
    artist: "Priya Verma (Y22)",
    medium: "Digital Painting",
    description: "A dreamlike, surreal landscape reimagining the IIT Kanpur campus under cosmic, paint-splattered skies.",
  },
];

export default function ArtworkSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for prev, 1 for next

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      scale: 1.05,
      x: dir > 0 ? 50 : -50,
    }),
    center: {
      zIndex: 1,
      opacity: 1,
      scale: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      zIndex: 0,
      opacity: 0,
      scale: 0.95,
      x: dir > 0 ? -50 : 50,
    }),
  };

  return (
    <div className="relative w-full h-[70vh] md:h-[85vh] bg-slate-950 overflow-hidden flex items-center justify-center">
      {/* Background Dimmer */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/20 z-10" />

      {/* Slide Images */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.8 },
              scale: { duration: 0.8 }
            }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={slides[currentIndex].src}
              alt={slides[currentIndex].title}
              fill
              priority
              className="object-cover object-center transform scale-102 transition-transform duration-[7000ms] ease-out select-none"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Captions */}
      <div className="absolute bottom-16 left-6 md:bottom-24 md:left-24 z-20 max-w-xl pr-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-rose animate-pulse" />
              <span className="text-[10px] uppercase tracking-wider text-slate-300 font-semibold">
                Featured Artwork
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white tracking-wide">
              {slides[currentIndex].title}
            </h2>
            <p className="text-sm md:text-base text-slate-300 font-serif italic">
              By {slides[currentIndex].artist} &mdash; {slides[currentIndex].medium}
            </p>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans font-light">
              {slides[currentIndex].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Manual Slide Controls */}
      <div className="absolute bottom-6 right-6 md:bottom-24 md:right-24 z-20 flex space-x-3">
        <button
          onClick={prevSlide}
          className="p-3 rounded-full bg-slate-900/60 border border-white/5 hover:border-brand-rose hover:bg-slate-900 text-white transition-all duration-300"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={nextSlide}
          className="p-3 rounded-full bg-slate-900/60 border border-white/5 hover:border-brand-rose hover:bg-slate-900 text-white transition-all duration-300"
          aria-label="Next Slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:left-24 md:translate-x-0 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-8 bg-brand-rose"
                : "w-2 bg-slate-600 hover:bg-slate-400"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
