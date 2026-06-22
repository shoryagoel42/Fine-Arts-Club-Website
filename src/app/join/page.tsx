"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, ShieldCheck, Award, HeartHandshake } from "lucide-react";

export default function JoinUs() {
  const [formData, setFormData] = useState({
    name: "",
    rollNumber: "",
    hall: "",
    year: "Y25",
    medium: "Painting",
    about: "",
    portfolio: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.rollNumber || !formData.about) {
      alert("Please fill in all the required fields.");
      return;
    }
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      rollNumber: "",
      hall: "",
      year: "Y25",
      medium: "Painting",
      about: "",
      portfolio: "",
    });
    setSubmitted(false);
  };

  return (
    <div className="w-full pt-32 pb-24 space-y-24">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
        <div className="space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-rose bg-brand-rose/5 border border-brand-rose/10 px-3 py-1 rounded-full">
            Recruitments 2026
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white tracking-wide">
            Join the <span className="text-gradient-artistic font-serif">Canvas</span>
          </h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-brand-violet to-brand-rose mx-auto" />
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
            Apply to become an official member of the Fine Arts Club, IIT Kanpur. Whether you&apos;re an experienced artist or starting fresh, there&apos;s a space for you.
          </p>
        </div>
      </section>

      {/* Perks & Benefits */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-panel p-8 rounded-2xl space-y-4 text-left"
        >
          <div className="p-3 bg-brand-rose/10 border border-brand-rose/20 text-brand-rose rounded-xl w-fit">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-white">Full Material Access</h3>
          <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
            Members get unlimited access to easels, drawing boards, oil paints, acrylics, professional sketches, canvases, and clay, entirely free.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-panel p-8 rounded-2xl space-y-4 text-left"
        >
          <div className="p-3 bg-brand-violet/10 border border-brand-violet/20 text-brand-violet rounded-xl w-fit">
            <Award className="h-6 w-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-white">Represent IIT Kanpur</h3>
          <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
            Participate in prestigious inter-college meets, national level art festivals, and showcase your work in campus-wide galleries.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-panel p-8 rounded-2xl space-y-4 text-left"
        >
          <div className="p-3 bg-brand-amber/10 border border-brand-amber/20 text-brand-amber rounded-xl w-fit">
            <HeartHandshake className="h-6 w-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-white">Mentorship & Jams</h3>
          <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
            Learn directly from talented seniors and invited professionals through structural classes, sketching trips, and weekly casual painting sessions.
          </p>
        </motion.div>
      </section>

      {/* Registration Form & Timeline */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Timeline */}
        <div className="lg:col-span-4 space-y-8 text-left">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-white">Recruitment Process</h2>
            <div className="h-[1px] w-12 bg-brand-rose" />
          </div>

          <div className="space-y-6 relative border-l border-white/5 pl-6 ml-3">
            <div className="relative">
              <span className="absolute -left-9 top-1.5 h-6 w-6 rounded-full bg-brand-rose border border-slate-950 flex items-center justify-center text-[10px] font-bold text-white">
                1
              </span>
              <h4 className="text-sm font-semibold text-white">Submit Online Form</h4>
              <p className="text-xs text-slate-400 font-light">Fill out your profile and upload any previous work sketches or links (if any).</p>
            </div>
            <div className="relative">
              <span className="absolute -left-9 top-1.5 h-6 w-6 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-[10px] font-bold text-slate-400">
                2
              </span>
              <h4 className="text-sm font-semibold text-white">Club Room Meetup</h4>
              <p className="text-xs text-slate-400 font-light">An informal, friendly chat with coordinators to discuss your interests and show physical works.</p>
            </div>
            <div className="relative">
              <span className="absolute -left-9 top-1.5 h-6 w-6 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-[10px] font-bold text-slate-400">
                3
              </span>
              <h4 className="text-sm font-semibold text-white">Live Jam Trial</h4>
              <p className="text-xs text-slate-400 font-light">A fun 2-hour drawing block where candidates paint/sketch together on a casual theme.</p>
            </div>
          </div>
        </div>

        {/* Application Form */}
        <div className="lg:col-span-8">
          <div className="glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white/5 text-left">
            <div className="absolute top-0 right-0 h-32 w-32 bg-brand-violet/5 rounded-full blur-2xl pointer-events-none" />

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="recruitment-form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3 className="font-serif text-xl font-bold text-white mb-6">Membership Application</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                        Full Name <span className="text-brand-rose">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="e.g. Rahul Verma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-rose transition-colors"
                      />
                    </div>

                    {/* Roll No */}
                    <div className="space-y-2">
                      <label htmlFor="rollNumber" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                        Roll Number <span className="text-brand-rose">*</span>
                      </label>
                      <input
                        id="rollNumber"
                        type="text"
                        required
                        placeholder="e.g. 230784"
                        value={formData.rollNumber}
                        onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-rose transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {/* Hall */}
                    <div className="space-y-2">
                      <label htmlFor="hall" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                        Hall of Residence
                      </label>
                      <input
                        id="hall"
                        type="text"
                        placeholder="e.g. Hall 4"
                        value={formData.hall}
                        onChange={(e) => setFormData({ ...formData, hall: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-rose transition-colors"
                      />
                    </div>

                    {/* Year */}
                    <div className="space-y-2">
                      <label htmlFor="year" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                        Batch / Year
                      </label>
                      <select
                        id="year"
                        value={formData.year}
                        onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-rose transition-colors"
                      >
                        <option value="Y25">Y25 (1st Year)</option>
                        <option value="Y24">Y24 (2nd Year)</option>
                        <option value="Y23">Y23 (3rd Year)</option>
                        <option value="Y22">Y22 (4th Year)</option>
                      </select>
                    </div>

                    {/* Medium */}
                    <div className="space-y-2">
                      <label htmlFor="medium" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                        Primary Medium
                      </label>
                      <select
                        id="medium"
                        value={formData.medium}
                        onChange={(e) => setFormData({ ...formData, medium: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-rose transition-colors"
                      >
                        <option value="Painting">Painting</option>
                        <option value="Sketching">Sketching</option>
                        <option value="Digital">Digital Art</option>
                        <option value="Sculpture">Sculpting</option>
                        <option value="Beginner">Beginner / Exploring</option>
                      </select>
                    </div>
                  </div>

                  {/* About Art */}
                  <div className="space-y-2">
                    <label htmlFor="about" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Tell us about your interest in art <span className="text-brand-rose">*</span>
                    </label>
                    <textarea
                      id="about"
                      rows={4}
                      required
                      placeholder="Why do you want to join? Any previous experience or why you want to explore art..."
                      value={formData.about}
                      onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-rose transition-colors resize-none"
                    />
                  </div>

                  {/* Portfolio Link */}
                  <div className="space-y-2">
                    <label htmlFor="portfolio" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Portfolio / Work Link <span className="text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="portfolio"
                      type="url"
                      placeholder="Drive link, Instagram, Behance, or GitHub link"
                      value={formData.portfolio}
                      onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-rose transition-colors"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-xl text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-brand-violet to-brand-rose hover:from-brand-rose hover:to-brand-violet text-white transition-all duration-300 flex justify-center items-center space-x-2"
                    >
                      {loading ? (
                        <span>Submitting Application...</span>
                      ) : (
                        <>
                          <span>Submit Application</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 flex flex-col items-center justify-center text-center space-y-6"
                >
                  <CheckCircle2 className="h-16 w-16 text-emerald-400 animate-bounce" />
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-white">Application Received!</h3>
                    <p className="text-sm text-slate-400 max-w-sm">
                      Thank you for applying, {formData.name}. We will review your application and send meeting slots to your IITK student email shortly.
                    </p>
                  </div>
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 rounded-full border border-white/10 hover:border-brand-rose text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white transition-colors duration-300"
                  >
                    Submit Another Response
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
