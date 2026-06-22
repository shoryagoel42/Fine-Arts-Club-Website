"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface Artwork {
  src: string;
  title: string;
  artist: string;
  medium: string;
  description: string;
}

interface LightboxProps {
  artwork: Artwork | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({ artwork, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    if (!artwork) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    // Lock body scroll
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [artwork, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {artwork && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col md:flex-row items-center justify-center bg-slate-950/95 backdrop-blur-xl p-4 md:p-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-55 p-3 rounded-full bg-slate-900 border border-white/10 hover:border-brand-rose hover:text-brand-rose text-slate-300 transition-all duration-300"
            aria-label="Close Lightbox"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Left Arrow */}
          <button
            onClick={onPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-slate-900/60 border border-white/5 hover:border-brand-rose text-white transition-all duration-300"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-slate-900/60 border border-white/5 hover:border-brand-rose text-white transition-all duration-300"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Media container */}
          <div className="flex-1 flex items-center justify-center w-full max-w-4xl h-[50vh] md:h-[80vh] relative select-none">
            <motion.div
              key={artwork.src}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full relative"
            >
              <Image
                src={artwork.src}
                alt={artwork.title}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 80vw"
                priority
              />
            </motion.div>
          </div>

          {/* Info Side Panel / Bottom Panel */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="w-full md:w-80 md:ml-8 mt-6 md:mt-0 text-left space-y-4 md:border-l md:border-white/10 md:pl-8 self-center md:self-start md:pt-16"
          >
            <div>
              <span className="text-xs uppercase tracking-wider text-brand-rose font-bold">
                {artwork.medium}
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mt-1">
                {artwork.title}
              </h2>
              <p className="text-sm text-slate-300 font-serif italic mt-1">
                By {artwork.artist}
              </p>
            </div>

            <div className="h-[1px] w-12 bg-gradient-to-r from-brand-violet to-brand-rose" />

            <p className="text-xs leading-relaxed text-slate-400 font-light font-sans">
              {artwork.description}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
