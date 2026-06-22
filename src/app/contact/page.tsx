"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Clock, Plus, Minus, CheckCircle2, ArrowRight } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Where is the club room located?",
    answer: "Our club room is on the first floor of the Student Activity Center (SAC), near the Media Cell and right above the SAC canteen at IIT Kanpur.",
  },
  {
    question: "What are the timings of the club room?",
    answer: "The club room is officially open daily from 6:00 PM to 10:00 PM. However, during major college festivals like Antaragni and Techkriti, it remains open 24/7 for project work.",
  },
  {
    question: "Can I borrow art supplies for my hostel room?",
    answer: "Yes, registered members can issue basic sketch blocks, acrylic paints, and brushes. Canvases, easel stands, and sculpting materials must be used inside the club room.",
  },
  {
    question: "How do I pitch a wall painting idea on campus?",
    answer: "We are always looking to color the campus! You can submit your concept draft and wall dimensions through the contact form or email our Wall Painting Coordinator directly.",
  },
  {
    question: "Who can attend the weekly art jams?",
    answer: "Anyone! Sunday Art Jams are completely open to all IITK students, including UG/PG students, research scholars, and campus residents.",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all the required fields.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
    setSubmitted(false);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="w-full pt-32 pb-24 space-y-24">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
        <div className="space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-rose bg-brand-rose/5 border border-brand-rose/10 px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white tracking-wide">
            Contact <span className="text-gradient-artistic font-serif">Us</span>
          </h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-brand-violet to-brand-rose mx-auto" />
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
            Have questions about workshops, need art supplies, or want to pitch a collaborative wall mural project? Drop us a line.
          </p>
        </div>
      </section>

      {/* Info & Form */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Info Blocks */}
        <div className="lg:col-span-5 space-y-8 text-left">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-white">Connect with FAC</h2>
            <div className="h-[1px] w-12 bg-brand-rose" />
          </div>

          <div className="space-y-6">
            {/* Location */}
            <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-900/30 border border-white/5">
              <div className="p-3 bg-brand-rose/10 border border-brand-rose/20 text-brand-rose rounded-xl shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">Location</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  Fine Arts Club Room, SAC 1st Floor,<br />
                  Student Activity Center, IIT Kanpur,<br />
                  Kalyanpur, Kanpur, UP - 208016
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-900/30 border border-white/5">
              <div className="p-3 bg-brand-violet/10 border border-brand-violet/20 text-brand-violet rounded-xl shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">Email Address</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  General: <a href="mailto:finearts.iitk@gmail.com" className="hover:text-brand-rose transition-colors">finearts.iitk@gmail.com</a><br />
                  Official: <a href="mailto:finearts@iitk.ac.in" className="hover:text-brand-rose transition-colors">finearts@iitk.ac.in</a>
                </p>
              </div>
            </div>

            {/* Timings */}
            <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-900/30 border border-white/5">
              <div className="p-3 bg-brand-amber/10 border border-brand-amber/20 text-brand-amber rounded-xl shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">Timings</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  Open Daily: 6:00 PM - 10:00 PM<br />
                  Sundays: 3:00 PM - 8:00 PM (Art Jams)
                </p>
              </div>
            </div>
          </div>

          {/* Artistic Map Placeholder */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/5 bg-slate-950 flex flex-col justify-center items-center p-6 text-center">
            {/* SVG campus map grid lines styling */}
            <div className="absolute inset-0 opacity-10 flex flex-col justify-between p-2 pointer-events-none">
              <div className="w-full h-[1px] bg-white" />
              <div className="w-full h-[1px] bg-white" />
              <div className="w-full h-[1px] bg-white" />
              <div className="w-[1px] h-full bg-white absolute left-1/3" />
              <div className="w-[1px] h-full bg-white absolute left-2/3" />
            </div>
            <MapPin className="h-8 w-8 text-brand-rose animate-pulse mb-3" />
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">IIT Kanpur SAC Map</h4>
            <p className="text-[10px] text-slate-500 max-w-xs mt-1">
              Find us directly behind the SAC Sports Ground, adjacent to the Media Cell on the upper floor corridor.
            </p>
          </div>
        </div>

        {/* Form Panel */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white/5 text-left">
            <div className="absolute top-0 right-0 h-32 w-32 bg-brand-rose/5 rounded-full blur-2xl pointer-events-none" />

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3 className="font-serif text-xl font-bold text-white mb-6">Send a Message</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                        Your Name <span className="text-brand-rose">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="e.g. Rahul"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-rose transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                        Your Email <span className="text-brand-rose">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="e.g. rahul@iitk.ac.in"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-rose transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label htmlFor="contact-subject" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="e.g. Wall painting collaboration request"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-rose transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Message <span className="text-brand-rose">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      placeholder="Write your message details here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-rose transition-colors resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-xl text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-brand-violet to-brand-rose hover:from-brand-rose hover:to-brand-violet text-white transition-all duration-300 flex justify-center items-center space-x-2"
                    >
                      {loading ? (
                        <span>Sending Message...</span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 flex flex-col items-center justify-center text-center space-y-6"
                >
                  <CheckCircle2 className="h-16 w-16 text-emerald-400 animate-bounce" />
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-white">Message Sent!</h3>
                    <p className="text-sm text-slate-400 max-w-sm">
                      Thank you for contacting us. One of our coordinators will get back to you shortly at {formData.email}.
                    </p>
                  </div>
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 rounded-full border border-white/10 hover:border-brand-rose text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white transition-colors duration-300"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 md:px-12 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="font-serif text-3xl font-bold text-white">Frequently Asked Questions</h2>
          <div className="h-[1px] w-24 bg-gradient-to-r from-brand-violet to-brand-rose mx-auto" />
        </div>

        <div className="space-y-4 text-left">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-white/5 bg-slate-900/30 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left text-sm md:text-base font-semibold text-white hover:bg-slate-900/50 transition-colors"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <Minus className="h-4 w-4 text-brand-rose shrink-0 ml-4" />
                  ) : (
                    <Plus className="h-4 w-4 text-slate-400 shrink-0 ml-4" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 pt-1 border-t border-white/5 text-xs md:text-sm text-slate-400 font-light leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
