"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Brush, Sparkles, Compass, ShieldAlert } from "lucide-react";
import ArtworkSlideshow from "@/components/ArtworkSlideshow";
import EventCard from "@/components/EventCard";
import ArtworkCard from "@/components/ArtworkCard";
import { useState } from "react";
import Lightbox from "@/components/Lightbox";

const featuredArtworks = [
  {
    src: "/images/art_vibrant_oil.png",
    title: "Vibrant Echoes",
    artist: "Aarav Mehta",
    medium: "Oil on Canvas" as const,
    description: "An exploration of emotional intensity and raw texture through dynamic brushstrokes.",
  },
  {
    src: "/images/art_charcoal_sketch.png",
    title: "Whispering Stones",
    artist: "Sneha Iyer",
    medium: "Charcoal Sketch" as const,
    description: "Capturing the architectural heritage and deep, intricate stone carvings of Indian temples.",
  },
  {
    src: "/images/art_digital_landscape.png",
    title: "Antaral",
    artist: "Priya Verma",
    medium: "Digital Painting" as const,
    description: "A dreamlike, surreal landscape reimagining the IIT Kanpur campus under cosmic, paint-splattered skies.",
  },
];

const featuredEvents = [
  {
    title: "Artistic Horizons Exhibition",
    date: "Oct 12 - Oct 15, 2026",
    location: "Outreach Auditorium, IIT Kanpur",
    category: "Exhibition" as const,
    status: "Upcoming" as const,
    description: "The annual grand exhibition showcasing over 200 paintings, sketches, and digital art pieces created by the student community of IIT Kanpur.",
  },
  {
    title: "Charcoal Portraiture Masterclass",
    date: "Sep 28, 2026",
    location: "Fine Arts Room, SAC",
    category: "Workshop" as const,
    status: "Upcoming" as const,
    description: "A hands-on workshop led by renowned charcoal artist Vinay Gupta, teaching techniques of shading, structural mapping, and capturing expression.",
  },
];

export default function Home() {
  const [selectedArtwork, setSelectedArtwork] = useState<typeof featuredArtworks[number] | null>(null);

  const handleNextArtwork = () => {
    if (!selectedArtwork) return;
    const currentIndex = featuredArtworks.findIndex((art) => art.src === selectedArtwork.src);
    const nextIndex = currentIndex === featuredArtworks.length - 1 ? 0 : currentIndex + 1;
    setSelectedArtwork(featuredArtworks[nextIndex]);
  };

  const handlePrevArtwork = () => {
    if (!selectedArtwork) return;
    const currentIndex = featuredArtworks.findIndex((art) => art.src === selectedArtwork.src);
    const prevIndex = currentIndex === 0 ? featuredArtworks.length - 1 : currentIndex - 1;
    setSelectedArtwork(featuredArtworks[prevIndex]);
  };

  return (
    <div className="w-full space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative w-full">
        <ArtworkSlideshow />
        
        {/* Floating Hero Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center z-20 pointer-events-none px-6">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-4 max-w-4xl"
          >
            <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.3em] text-brand-rose bg-slate-950/60 border border-white/5 px-4 py-2 rounded-full backdrop-blur-md inline-block pointer-events-auto">
              Welcome to the Creative Canvas of IITK
            </span>
            <h1 className="font-serif text-5xl md:text-8xl font-bold tracking-tight text-white leading-tight drop-shadow-lg select-none">
              Where Minds Imagine,<br />
              <span className="text-gradient-artistic">Hands Create.</span>
            </h1>
            <p className="text-sm md:text-lg text-slate-300 max-w-xl mx-auto drop-shadow font-light select-none">
              Explore the artistic vision of the student community at the Indian Institute of Technology, Kanpur.
            </p>
            <div className="pt-6 flex flex-col sm:flex-row justify-center items-center gap-4 pointer-events-auto">
              <Link
                href="/gallery"
                className="px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-brand-violet to-brand-rose hover:from-brand-rose hover:to-brand-violet text-white transition-all duration-300 shadow-lg shadow-brand-violet/20 hover:scale-105"
              >
                Browse Gallery
              </Link>
              <Link
                href="/join"
                className="px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider bg-slate-900/80 hover:bg-slate-900 border border-white/10 hover:border-brand-rose text-white transition-all duration-300 backdrop-blur-sm hover:scale-105"
              >
                Join the Club
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-32">
        {/* Core Pillars / Specialties */}
        <section className="space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white">Our Artistic Mediums</h2>
            <div className="h-[1px] w-24 bg-gradient-to-r from-brand-violet to-brand-rose mx-auto" />
            <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
              We foster creativity across diverse artistic disciplines, providing materials, mentorship, and opportunities to experiment and excel.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Painting */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-panel p-8 rounded-2xl space-y-6 glass-panel-hover text-left"
            >
              <div className="p-3 bg-brand-rose/10 border border-brand-rose/20 rounded-xl w-fit text-brand-rose">
                <Brush className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white">Painting</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
                From classical oil on canvas and soft watercolors to experimental acrylic layering, we celebrate colors in all their vibrant dimensions.
              </p>
            </motion.div>

            {/* Sketching */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-panel p-8 rounded-2xl space-y-6 glass-panel-hover text-left"
            >
              <div className="p-3 bg-brand-violet/10 border border-brand-violet/20 rounded-xl w-fit text-brand-violet">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white">Sketching & Ink</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
                Intricate pencil shading, charcoal sketching, and ink wash illustrations capturing textures, structures, and anatomical forms.
              </p>
            </motion.div>

            {/* Digital Art */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-panel p-8 rounded-2xl space-y-6 glass-panel-hover text-left"
            >
              <div className="p-3 bg-brand-cyan/10 border border-brand-cyan/20 rounded-xl w-fit text-brand-cyan">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white">Digital Mediums</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
                3D modeling, conceptual digital painting, character design, and vector art blending technology with traditional art concepts.
              </p>
            </motion.div>

            {/* Sculpting */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-panel p-8 rounded-2xl space-y-6 glass-panel-hover text-left"
            >
              <div className="p-3 bg-brand-amber/10 border border-brand-amber/20 rounded-xl w-fit text-brand-amber">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white">Sculpture & 3D</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
                Hands-on clay modeling, papercraft, plaster of paris molding, and tactile art installations that explore spatial forms.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Featured Artwork Section */}
        <section className="space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
            <div className="space-y-4">
              <span className="text-xs uppercase font-bold tracking-widest text-brand-rose">The Gallery</span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-white">Recent Artworks</h2>
              <div className="h-[1px] w-24 bg-gradient-to-r from-brand-violet to-brand-rose" />
            </div>
            <Link
              href="/gallery"
              className="group flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white transition-colors duration-300"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredArtworks.map((art, index) => (
              <ArtworkCard
                key={index}
                src={art.src}
                title={art.title}
                artist={art.artist}
                medium={art.medium}
                onClick={() => setSelectedArtwork(art)}
              />
            ))}
          </div>
        </section>

        {/* Events Teaser */}
        <section className="space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
            <div className="space-y-4">
              <span className="text-xs uppercase font-bold tracking-widest text-brand-rose">Events & Workshops</span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-white">What&apos;s Happening</h2>
              <div className="h-[1px] w-24 bg-gradient-to-r from-brand-violet to-brand-rose" />
            </div>
            <Link
              href="/events"
              className="group flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white transition-colors duration-300"
            >
              <span>View Calendar</span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredEvents.map((evt, index) => (
              <EventCard
                key={index}
                title={evt.title}
                date={evt.date}
                location={evt.location}
                category={evt.category}
                status={evt.status}
                description={evt.description}
                ctaText="Register on Campus"
              />
            ))}
          </div>
        </section>

        {/* Dynamic Join CTA */}
        <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-slate-900/30 p-8 md:p-16 text-center">
          {/* Decorative glowing gradient orbs inside cards */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-violet/10 via-brand-rose/10 to-brand-amber/10 pointer-events-none opacity-50" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 bg-brand-rose/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-rose">Recruitments Open</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight">
              Begin Your Artistic journey in <span className="text-gradient-artistic font-serif">Fine Arts Club</span>
            </h2>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
              Whether you are an experienced painter or a curious beginner looking to pick up a brush for the first time, you will find a home with us. Access resources, attend exclusive sessions, and participate in campus-wide wall paintings.
            </p>
            <div className="pt-4">
              <Link
                href="/join"
                className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-brand-violet to-brand-rose hover:from-brand-rose hover:to-brand-violet text-white transition-all duration-300 shadow-md shadow-brand-rose/10 hover:shadow-brand-rose/25 hover:scale-105"
              >
                <span>Apply for Membership</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox for Artworks */}
      <Lightbox
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
        onPrev={handlePrevArtwork}
        onNext={handleNextArtwork}
      />
    </div>
  );
}
