"use client";

import TeamCard from "@/components/TeamCard";


const teamHeads = [
  {
    name: "Ananya Sen",
    role: "Club President & Head",
    year: "Y22",
    email: "ananyas@iitk.ac.in",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  {
    name: "Aarav Mehta",
    role: "Creative Director & Head",
    year: "Y22",
    email: "aaravm@iitk.ac.in",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
];

const teamCoordinators = [
  {
    name: "Sneha Iyer",
    role: "Sketching Coordinator",
    year: "Y23",
    email: "snehai@iitk.ac.in",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  {
    name: "Rohan Sharma",
    role: "Sculpture & 3D Coordinator",
    year: "Y23",
    email: "rohansh@iitk.ac.in",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  {
    name: "Priya Verma",
    role: "Digital Mediums Coordinator",
    year: "Y23",
    email: "priyav@iitk.ac.in",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  {
    name: "Devansh Gupta",
    role: "Wall Painting Coordinator",
    year: "Y23",
    email: "devanshg@iitk.ac.in",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
];

const teamCore = [
  {
    name: "Aditi Rao",
    role: "Painting Core Member",
    year: "Y24",
    email: "aditir@iitk.ac.in",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  {
    name: "Karan Johar",
    role: "Logistics Core Member",
    year: "Y24",
    email: "karanj@iitk.ac.in",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  {
    name: "Neha Sharma",
    role: "PR & Design Core Member",
    year: "Y24",
    email: "nehas@iitk.ac.in",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
];

export default function Team() {
  return (
    <div className="w-full pt-32 pb-24 space-y-24">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
        <div className="space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-rose bg-brand-rose/5 border border-brand-rose/10 px-3 py-1 rounded-full">
            The Creative Force
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white tracking-wide">
            Meet the <span className="text-gradient-artistic font-serif">Team</span>
          </h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-brand-violet to-brand-rose mx-auto" />
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
            The executive committee, coordinators, and active core members who keep the canvases filled and the club room running smoothly at IIT Kanpur.
          </p>
        </div>
      </section>

      {/* Club Heads */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="text-left space-y-2">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-white">Club Heads</h2>
          <div className="h-[1px] w-12 bg-brand-rose" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {teamHeads.map((head, index) => (
            <TeamCard
              key={index}
              name={head.name}
              role={head.role}
              year={head.year}
              email={head.email}
              linkedin={head.linkedin}
              instagram={head.instagram}
            />
          ))}
        </div>
      </section>

      {/* Coordinators */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="text-left space-y-2">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-white">Coordinators</h2>
          <div className="h-[1px] w-12 bg-brand-violet" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {teamCoordinators.map((coordinator, index) => (
            <TeamCard
              key={index}
              name={coordinator.name}
              role={coordinator.role}
              year={coordinator.year}
              email={coordinator.email}
              linkedin={coordinator.linkedin}
              instagram={coordinator.instagram}
            />
          ))}
        </div>
      </section>

      {/* Core Committee */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="text-left space-y-2">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-white">Core Members</h2>
          <div className="h-[1px] w-12 bg-brand-amber" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {teamCore.map((member, index) => (
            <TeamCard
              key={index}
              name={member.name}
              role={member.role}
              year={member.year}
              email={member.email}
              linkedin={member.linkedin}
              instagram={member.instagram}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
