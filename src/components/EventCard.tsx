"use client";

import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface EventCardProps {
  title: string;
  date: string;
  location: string;
  category: "Workshop" | "Exhibition" | "Competition";
  status: "Upcoming" | "Ongoing" | "Completed";
  description: string;
  ctaText?: string;
  onClickCta?: () => void;
}

export default function EventCard({
  title,
  date,
  location,
  category,
  status,
  description,
  ctaText = "Learn More",
  onClickCta,
}: EventCardProps) {
  const statusColors = {
    Upcoming: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Ongoing: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Completed: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  };

  const categoryGradients = {
    Workshop: "from-brand-violet/20 via-slate-900 to-slate-950",
    Exhibition: "from-brand-rose/20 via-slate-900 to-slate-950",
    Competition: "from-brand-amber/20 via-slate-900 to-slate-950",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br ${categoryGradients[category]} p-6 md:p-8 flex flex-col justify-between h-full glass-panel-hover`}
    >
      {/* Decorative accent orb */}
      <div className="absolute top-0 right-0 h-32 w-32 bg-white/2 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />

      <div className="space-y-4">
        {/* Badges */}
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
            {category}
          </span>
          <span className={`text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border ${statusColors[status]}`}>
            {status}
          </span>
        </div>

        {/* Info */}
        <div className="space-y-2">
          <h3 className="font-serif text-xl md:text-2xl font-bold text-white tracking-wide leading-tight transition-colors duration-300">
            {title}
          </h3>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
            <span className="flex items-center space-x-1">
              <Calendar className="h-3.5 w-3.5 text-brand-rose" />
              <span>{date}</span>
            </span>
            <span className="flex items-center space-x-1">
              <MapPin className="h-3.5 w-3.5 text-brand-violet" />
              <span>{location}</span>
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs md:text-sm leading-relaxed text-slate-400 font-light">
          {description}
        </p>
      </div>

      {/* Footer / CTA */}
      <div className="pt-6 mt-auto">
        <button
          onClick={onClickCta}
          className="group flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-white hover:text-brand-rose transition-colors duration-300"
        >
          <span>{ctaText}</span>
          <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
        </button>
      </div>
    </motion.div>
  );
}
