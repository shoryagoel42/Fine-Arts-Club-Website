"use client";

import { motion } from "framer-motion";
import { Brush, Users, Sparkles, Trophy, Quote } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <div className="w-full pt-32 pb-24 space-y-24">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4 max-w-3xl mx-auto"
        >
          <span className="text-xs uppercase font-bold tracking-widest text-brand-rose bg-brand-rose/5 border border-brand-rose/10 px-3 py-1 rounded-full">
            Our Story
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white tracking-wide leading-tight">
            Nurturing Creativity at <span className="text-gradient-artistic font-serif">IIT Kanpur</span>
          </h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-brand-violet to-brand-rose mx-auto" />
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
            The Fine Arts Club (FAC) is one of the oldest and most vibrant cultural clubs under the Students&apos; Gymkhana, IIT Kanpur. We provide a sanctuary for students to step away from equations and algorithms and immerse themselves in the world of color, shape, and expression.
          </p>
        </motion.div>
      </section>

      {/* Visual Block / Splash */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[40vh] md:h-[50vh] w-full rounded-3xl overflow-hidden border border-white/5"
        >
          <Image
            src="/images/art_digital_landscape.png"
            alt="Fine arts environment"
            fill
            className="object-cover opacity-80 filter saturate-75"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-xl text-left space-y-2 z-10">
            <h3 className="font-serif text-xl md:text-2xl font-bold text-white">The Canvas Room</h3>
            <p className="text-xs md:text-sm text-slate-300 font-light leading-relaxed">
              Located in the Student Activity Center, our club room is stocked with easel stands, canvases, paints, sculpting clays, and charcoal sets, open round-the-clock for every creative mind.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Core Philosophy & Culture */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-left"
        >
          <span className="text-xs uppercase font-bold tracking-widest text-brand-rose">Club Philosophy</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight">
            Art is for Everyone. No Exceptions.
          </h2>
          <p className="text-sm text-slate-400 font-light leading-relaxed">
            A common misconception is that you need to be a skilled painter to join the Fine Arts Club. We believe that art is a language of expression and discovery.
          </p>
          <p className="text-sm text-slate-400 font-light leading-relaxed">
            Our goal is to help beginners take their first brushstroke without fear of judgment, while offering advanced workshops and exhibitions for experienced artists to refine and showcase their talents.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-brand-rose/10 border border-brand-rose/20 text-brand-rose shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">400+ Active Members</h4>
                <p className="text-xs text-slate-500">A diverse community from all batches.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-brand-violet/10 border border-brand-violet/20 text-brand-violet shrink-0">
                <Brush className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Unlimited Materials</h4>
                <p className="text-xs text-slate-500">Free access to canvases, oils, and tools.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-slate-900/30 border border-white/5 rounded-3xl p-8 md:p-12 text-left space-y-6"
        >
          <div className="absolute top-0 right-0 h-32 w-32 bg-brand-rose/5 rounded-full blur-2xl pointer-events-none" />
          <Quote className="h-10 w-10 text-brand-rose/20" />
          <p className="font-serif text-lg md:text-xl text-slate-200 leading-relaxed italic">
            &quot;At FAC, we don&apos;t just teach techniques; we build a safe space where students can express their vulnerabilities and observations. Some of the most beautiful pieces on our gallery walls come from students who had never held a pencil before entering IITK.&quot;
          </p>
          <div className="h-[1px] w-12 bg-slate-800" />
          <div>
            <h4 className="text-sm font-bold text-white">Ananya Sen</h4>
            <p className="text-xs text-slate-500">Club President, Y22 Batch</p>
          </div>
        </motion.div>
      </section>

      {/* What We Do */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white">Our Major Milestones</h2>
          <div className="h-[1px] w-24 bg-gradient-to-r from-brand-violet to-brand-rose mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Wall Painting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel p-8 rounded-2xl space-y-4 text-left border border-white/5"
          >
            <div className="p-3 bg-brand-rose/10 border border-brand-rose/20 text-brand-rose rounded-xl w-fit">
              <Brush className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white">Wall Murals</h3>
            <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
              We periodically transform campus spots—canteen corridors, SAC block, and hostel common rooms—into vibrant storytelling murals and graffiti installations.
            </p>
          </motion.div>

          {/* Art Jam */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-8 rounded-2xl space-y-4 text-left border border-white/5"
          >
            <div className="p-3 bg-brand-violet/10 border border-brand-violet/20 text-brand-violet rounded-xl w-fit">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white">Weekly Jam Sessions</h3>
            <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
              Every Sunday evening, the club room hosts &apos;Art Jam&apos;—an informal meet where students play music, chat, and work on sketches or paint under the guidance of seniors.
            </p>
          </motion.div>

          {/* Exhibition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-panel p-8 rounded-2xl space-y-4 text-left border border-white/5"
          >
            <div className="p-3 bg-brand-amber/10 border border-brand-amber/20 text-brand-amber rounded-xl w-fit">
              <Trophy className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white">Inter-IIT Cultural Meet</h3>
            <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
              Our delegation represents IIT Kanpur at the Inter-IIT Cultural Meet annually. We compete in sketching, painting, model making, and street art, consistently bringing home podium finishes.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
