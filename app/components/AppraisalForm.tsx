"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Home, CheckCircle, Phone, Mail, Clock, MapPin, TrendingUp } from "lucide-react";

export default function AppraisalForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contact" className="py-24 bg-[#0d1117]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1fr_480px] gap-14 items-start">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}>
            <span className="inline-block bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">Free Appraisal</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Know What Your
              <span className="block bg-gradient-to-r from-amber-400 to-orange-300 bg-clip-text text-transparent">Property Is Worth</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">Get a detailed, data-driven property appraisal at absolutely no charge. No obligation, no pressure — just honest, expert advice about your property and the current Sydney market.</p>
            <div className="space-y-5 mb-10">
              {[
                { icon: Phone, label: "Call Us", value: "(02) 9123 4567", href: "tel:0291234567" },
                { icon: Mail, label: "Email", value: "hello@premierkey.com.au", href: "mailto:hello@premierkey.com.au" },
                { icon: MapPin, label: "Office", value: "Level 8, 1 Martin Place, Sydney CBD", href: "#" },
                { icon: Clock, label: "Hours", value: "Mon–Fri 8am–6pm · Sat 9am–4pm", href: "#" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-600 group-hover:border-amber-500 transition-colors">
                    <Icon className="w-5 h-5 text-amber-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wide">{label}</p>
                    <p className="text-white font-semibold text-sm">{value}</p>
                  </div>
                </a>
              ))}
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-1"><TrendingUp className="w-4 h-4 text-amber-400" /><p className="text-amber-300 font-bold text-sm">Our Average Result vs Suburb</p></div>
              <p className="text-slate-400 text-sm">PremierKey vendors achieve an average of 4.8% above the suburb median sale price. On a $2M property, that is $96,000 extra in your pocket.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}>
            {submitted ? (
              <div className="bg-white/5 border border-amber-500/30 rounded-3xl p-10 text-center">
                <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-5"><CheckCircle className="w-8 h-8 text-white" /></div>
                <h3 className="text-white font-black text-xl mb-2" style={{ fontFamily: "var(--font-display)" }}>Appraisal Request Received!</h3>
                <p className="text-slate-400">One of our agents will contact you within 2 business hours to arrange your appraisal at a time that suits you.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white/5 border border-white/10 rounded-3xl p-7 space-y-4">
                <h3 className="text-white font-black text-lg mb-2" style={{ fontFamily: "var(--font-display)" }}><Home className="w-5 h-5 text-amber-400 inline mr-2" />Request Free Appraisal</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">First Name *</label>
                    <input required type="text" placeholder="Sarah" className="w-full bg-white/8 border border-white/15 focus:border-amber-500/60 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Last Name *</label>
                    <input required type="text" placeholder="Mitchell" className="w-full bg-white/8 border border-white/15 focus:border-amber-500/60 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Phone *</label>
                  <input required type="tel" placeholder="04xx xxx xxx" className="w-full bg-white/8 border border-white/15 focus:border-amber-500/60 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Property Address *</label>
                  <input required type="text" placeholder="42 Centennial Ave, Paddington NSW 2021" className="w-full bg-white/8 border border-white/15 focus:border-amber-500/60 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Property Type</label>
                  <select className="w-full bg-white/8 border border-white/15 focus:border-amber-500/60 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors">
                    <option>House / Terrace</option>
                    <option>Apartment / Unit</option>
                    <option>Townhouse</option>
                    <option>Land</option>
                    <option>Commercial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">I am looking to...</label>
                  <select className="w-full bg-white/8 border border-white/15 focus:border-amber-500/60 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors">
                    <option>Sell in the next 3 months</option>
                    <option>Sell in 3–12 months</option>
                    <option>Just curious about current value</option>
                    <option>Buy a property</option>
                    <option>Rent out my property</option>
                  </select>
                </div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-amber-600/30 hover:-translate-y-0.5">
                  <Home className="w-5 h-5" /> Get My Free Appraisal
                </button>
                <p className="text-center text-slate-500 text-xs">Or call: <a href="tel:0291234567" className="text-amber-400 hover:underline font-semibold">(02) 9123 4567</a></p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
