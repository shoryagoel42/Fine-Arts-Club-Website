"use client";

import Image from "next/image";
import { Mail } from "lucide-react";
import { motion } from "framer-motion";

interface TeamCardProps {
  name: string;
  role: string;
  year: string;
  image?: string;
  email?: string;
  linkedin?: string;
  instagram?: string;
}

export default function TeamCard({
  name,
  role,
  year,
  image,
  email,
  linkedin,
  instagram,
}: TeamCardProps) {
  // Generate initials for the monogram fallback
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Create a pseudo-random gradient based on name length for artistic diversity
  const gradients = [
    "from-violet-600 via-fuchsia-600 to-rose-500",
    "from-cyan-500 via-blue-600 to-indigo-700",
    "from-amber-400 via-orange-500 to-rose-600",
    "from-emerald-400 via-teal-500 to-cyan-600",
  ];
  const gradient = gradients[name.length % gradients.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative rounded-2xl border border-white/5 bg-slate-900/40 p-6 flex flex-col items-center text-center glass-panel-hover"
    >
      {/* Avatar Container */}
      <div className="relative h-28 w-28 md:h-32 md:w-32 rounded-full overflow-hidden mb-6 border-2 border-white/5 group-hover:border-brand-rose transition-colors duration-500 flex items-center justify-center bg-slate-950">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 120px, 150px"
          />
        ) : (
          <div className={`h-full w-full bg-gradient-to-tr ${gradient} flex items-center justify-center text-white shadow-inner`}>
            <span className="font-serif text-3xl md:text-4xl font-bold tracking-wider select-none">
              {initials}
            </span>
          </div>
        )}
      </div>

      {/* Meta info */}
      <div className="space-y-1 mb-6">
        <h3 className="font-serif text-lg font-bold text-white tracking-wide">
          {name}
        </h3>
        <p className="text-xs uppercase tracking-widest text-brand-rose font-semibold">
          {role}
        </p>
        <p className="text-[10px] text-slate-500">
          Class of {year}
        </p>
      </div>

      {/* Social links */}
      <div className="flex space-x-3 mt-auto">
        {email && (
          <a
            href={`mailto:${email}`}
            className="p-2 rounded-full bg-slate-950 border border-white/5 hover:border-brand-amber hover:text-brand-amber text-slate-400 transition-colors duration-300"
            aria-label={`${name}'s Email`}
          >
            <Mail className="h-4 w-4" />
          </a>
        )}
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-slate-950 border border-white/5 hover:border-blue-500 hover:text-blue-500 text-slate-400 transition-colors duration-300 flex items-center justify-center"
            aria-label={`${name}'s LinkedIn`}
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
        )}
        {instagram && (
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-slate-950 border border-white/5 hover:border-brand-rose hover:text-brand-rose text-slate-400 transition-colors duration-300 flex items-center justify-center"
            aria-label={`${name}'s Instagram`}
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        )}
      </div>
    </motion.div>
  );
}
