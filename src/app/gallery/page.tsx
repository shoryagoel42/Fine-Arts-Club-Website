"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ArtworkCard from "@/components/ArtworkCard";
import Lightbox from "@/components/Lightbox";

const galleryArtworks = [
  {
    src: "/images/art_vibrant_oil.png",
    title: "Vibrant Echoes",
    artist: "Aarav Mehta (Y22)",
    medium: "Painting" as const,
    description: "An exploration of emotional intensity and raw texture through dynamic brushstrokes on canvas, blending warm golds and rich magentas.",
  },
  {
    src: "/images/art_charcoal_sketch.png",
    title: "Whispering Stones",
    artist: "Sneha Iyer (Y23)",
    medium: "Sketching" as const,
    description: "Capturing the architectural heritage and deep, intricate stone carvings of ancient Indian temples using natural compressed charcoal.",
  },
  {
    src: "/images/art_clay_sculpture.png",
    title: "Form in Motion",
    artist: "Rohan Sharma (Y21)",
    medium: "Sculpture" as const,
    description: "A modern abstract study of the human form, focusing on posture, motion, and balance using terracotta clay.",
  },
  {
    src: "/images/art_digital_landscape.png",
    title: "Antaral",
    artist: "Priya Verma (Y22)",
    medium: "Digital" as const,
    description: "A dreamlike, surreal landscape reimagining the IIT Kanpur campus under cosmic, paint-splattered skies on Photoshop.",
  },
  {
    src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop",
    title: "Metamorphosis",
    artist: "Karan Johar (Y24)",
    medium: "Painting" as const,
    description: "A watercolor painting investigating the delicate nature of blooming floral systems and the cycle of biological growth.",
  },
  {
    src: "https://images.unsplash.com/photo-1549887534-1541e9326642?q=80&w=800&auto=format&fit=crop",
    title: "Silent Monolith",
    artist: "Aditi Rao (Y23)",
    medium: "Sculpture" as const,
    description: "A chiselled marble-plaster abstraction representing human isolation, displaying clean lines and curved shadows.",
  },
  {
    src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop",
    title: "Spectrum of Chaos",
    artist: "Devansh Gupta (Y22)",
    medium: "Digital" as const,
    description: "A vibrant digital vector piece exploring visual sensory overload using bright contrast hues and repeating patterns.",
  },
  {
    src: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?q=80&w=800&auto=format&fit=crop",
    title: "Looming Shadows",
    artist: "Neha Sharma (Y25)",
    medium: "Sketching" as const,
    description: "An ink-and-pen crosshatch sketch mapping the architectural depth of the IIT Kanpur Lecture Hall Complex.",
  },
];

type MediumFilter = "All" | "Painting" | "Sketching" | "Digital" | "Sculpture";

export default function Gallery() {
  const [filter, setFilter] = useState<MediumFilter>("All");
  const [selectedArtwork, setSelectedArtwork] = useState<typeof galleryArtworks[number] | null>(null);

  const filteredArtworks = galleryArtworks.filter(
    (art) => filter === "All" || art.medium === filter
  );

  const tabs: { value: MediumFilter; label: string }[] = [
    { value: "All", label: "All Works" },
    { value: "Painting", label: "Painting" },
    { value: "Sketching", label: "Sketching" },
    { value: "Digital", label: "Digital" },
    { value: "Sculpture", label: "Sculpture" },
  ];

  const handleNextArtwork = () => {
    if (!selectedArtwork) return;
    const currentIndex = galleryArtworks.findIndex((art) => art.src === selectedArtwork.src);
    const nextIndex = currentIndex === galleryArtworks.length - 1 ? 0 : currentIndex + 1;
    setSelectedArtwork(galleryArtworks[nextIndex]);
  };

  const handlePrevArtwork = () => {
    if (!selectedArtwork) return;
    const currentIndex = galleryArtworks.findIndex((art) => art.src === selectedArtwork.src);
    const prevIndex = currentIndex === 0 ? galleryArtworks.length - 1 : currentIndex - 1;
    setSelectedArtwork(galleryArtworks[prevIndex]);
  };

  return (
    <div className="w-full pt-32 pb-24 space-y-16">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
        <div className="space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-rose bg-brand-rose/5 border border-brand-rose/10 px-3 py-1 rounded-full">
            Student Exhibition
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white tracking-wide">
            Art <span className="text-gradient-artistic font-serif">Gallery</span>
          </h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-brand-violet to-brand-rose mx-auto" />
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
            Browse our digital archive of physical paintings, charcoal sketches, sculptures, and digital art created by the students of IIT Kanpur. Click on any piece to enter the full-screen view.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 flex justify-center">
        <div className="flex flex-wrap items-center justify-center p-1.5 rounded-full bg-slate-900/60 border border-white/5 backdrop-blur-md gap-1 sm:gap-2">
          {tabs.map((tab) => {
            const isSelected = filter === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => setFilter(tab.value)}
                className={`relative px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-300 ${
                  isSelected ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeGalleryFilterIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-brand-violet to-brand-rose rounded-full"
                    style={{ zIndex: -1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredArtworks.map((art) => (
              <motion.div
                key={art.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <ArtworkCard
                  src={art.src}
                  title={art.title}
                  artist={art.artist}
                  medium={art.medium}
                  onClick={() => setSelectedArtwork(art)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredArtworks.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            No artworks found in this category.
          </div>
        )}
      </section>

      {/* Lightbox interaction */}
      <Lightbox
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
        onPrev={handlePrevArtwork}
        onNext={handleNextArtwork}
      />
    </div>
  );
}
