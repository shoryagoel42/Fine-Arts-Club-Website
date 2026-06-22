"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import EventCard from "@/components/EventCard";

const allEvents = [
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
  {
    title: "Galaxy Art Competitions",
    date: "Sep 05 - Sep 10, 2026",
    location: "SAC Hallways & Gardens",
    category: "Competition" as const,
    status: "Ongoing" as const,
    description: "The intra-campus art faceoff featuring live sketching, canvas painting, and clay modeling challenges. Represent your pool and win points!",
  },
  {
    title: "Clay Sculpting Workshop",
    date: "Aug 16, 2026",
    location: "SAC Lawn, IIT Kanpur",
    category: "Workshop" as const,
    status: "Completed" as const,
    description: "An introductory session to working with natural clay. Participants learned hand-building, coil structures, and relief carving.",
  },
  {
    title: "Campus Wall Painting Drive",
    date: "Jul 22 - Jul 25, 2026",
    location: "Canteen Area, Hall 4 & SAC",
    category: "Exhibition" as const,
    status: "Completed" as const,
    description: "A collaborative effort to clean and beautify campus walls. Students painted large scale murals themed around scientific exploration and art history.",
  },
  {
    title: "Splash Painting Contest",
    date: "Jun 10, 2026",
    location: "Fine Arts Room, SAC",
    category: "Competition" as const,
    status: "Completed" as const,
    description: "An energetic splash/action painting competition where participants were given 45 minutes to express abstract themes using random colors.",
  },
];

type CategoryFilter = "All" | "Workshop" | "Exhibition" | "Competition";

export default function Events() {
  const [filter, setFilter] = useState<CategoryFilter>("All");

  const filteredEvents = allEvents.filter(
    (evt) => filter === "All" || evt.category === filter
  );

  const tabs: { value: CategoryFilter; label: string }[] = [
    { value: "All", label: "All Events" },
    { value: "Workshop", label: "Workshops" },
    { value: "Exhibition", label: "Exhibitions" },
    { value: "Competition", label: "Competitions" },
  ];

  return (
    <div className="w-full pt-32 pb-24 space-y-16">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
        <div className="space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-rose bg-brand-rose/5 border border-brand-rose/10 px-3 py-1 rounded-full">
            Activities & Calendar
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white tracking-wide">
            Club <span className="text-gradient-artistic font-serif">Events</span>
          </h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-brand-violet to-brand-rose mx-auto" />
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
            Stay updated with our upcoming workshops, exhibitions, competitions, and collaborative painting drives. Filter events to find your area of interest.
          </p>
        </div>
      </section>

      {/* Tabs / Filter Controls */}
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
                    layoutId="activeFilterIndicator"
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

      {/* Events Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((evt) => (
              <motion.div
                key={evt.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <EventCard
                  title={evt.title}
                  date={evt.date}
                  location={evt.location}
                  category={evt.category}
                  status={evt.status}
                  description={evt.description}
                  ctaText={evt.status === "Completed" ? "View Gallery" : "Register Now"}
                  onClickCta={() => {
                    alert(`${evt.title} registration is open on campus through the student coordinator!`);
                  }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            No events found in this category.
          </div>
        )}
      </section>
    </div>
  );
}
