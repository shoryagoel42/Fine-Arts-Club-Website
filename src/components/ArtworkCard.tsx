"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";

interface ArtworkCardProps {
  src: string;
  title: string;
  artist: string;
  medium: string;
  onClick: () => void;
}

export default function ArtworkCard({ src, title, artist, medium, onClick }: ArtworkCardProps) {
  return (
    <motion.div
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-white/5 bg-slate-900/40 glass-panel-hover"
      whileHover={{ y: -4 }}
      layout
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={src}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div className="w-full flex justify-between items-end">
            <div className="space-y-1 text-left">
              <span className="text-[10px] uppercase tracking-wider text-brand-rose font-bold">
                {medium}
              </span>
              <h3 className="font-serif text-lg font-bold text-white leading-tight">
                {title}
              </h3>
              <p className="text-xs text-slate-300">
                By {artist}
              </p>
            </div>
            <div className="p-2 rounded-full bg-brand-rose/20 border border-brand-rose/30 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <Maximize2 className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
      <div className="p-4 md:hidden border-t border-white/5 bg-slate-900/60 text-left">
        <span className="text-[9px] uppercase tracking-wider text-brand-rose font-bold">{medium}</span>
        <h3 className="font-serif text-base font-bold text-white truncate">{title}</h3>
        <p className="text-xs text-slate-400">By {artist}</p>
      </div>
    </motion.div>
  );
}
