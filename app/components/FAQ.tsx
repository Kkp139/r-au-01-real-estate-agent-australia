"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "How much does it cost to sell with PremierKey?", a: "Our commission is negotiated on a case-by-case basis and is performance-linked. We do not charge a flat fee regardless of outcome. Marketing costs (photography, video, portal listings) are separate and transparent — we provide an itemised quote before you commit to anything. No surprises." },
  { q: "Should I sell by auction or private treaty?", a: "Auction is typically best for unique or high-demand properties where competitive bidding will drive the price up. Private treaty works well when there is a clear market price and time certainty matters. We will recommend the right method for your property after a thorough appraisal — not a one-size-fits-all answer." },
  { q: "How long will it take to sell my property?", a: "Our average is 14 days on market — less than half the Sydney average. Auction campaigns typically run 3–4 weeks from listing to auction day. We can also sell off-market within days if the right buyer is in our database. Timeline depends on your property and market conditions at the time." },
  { q: "Do you offer off-market sales?", a: "Yes. With 12,000+ pre-qualified buyers in our database, we frequently match sellers with buyers before a property hits the public market. Off-market sales offer privacy, speed, and reduced disruption. Ask us if this suits your situation." },
  { q: "What do I need to do before listing?", a: "We recommend a pre-sale building and pest inspection (removes buyer uncertainty and protects your negotiating position), a property styling consultation, and ensuring the property is clean and well-presented. We will walk you through everything at your appraisal." },
  { q: "Can you manage my investment property?", a: "Yes. Our property management team handles everything — tenant sourcing, NCAT-compliant lease agreements, rent collection, maintenance coordination, and end-of-year financial statements. We currently manage 140+ properties with a vacancy rate of just 2.1%." },
  { q: "What areas do you cover?", a: "Our primary markets are Sydney's Eastern Suburbs (Paddington, Woollahra, Double Bay, Bondi), Inner West (Newtown, Balmain, Leichhardt), Lower North Shore (Mosman, Cremorne, Neutral Bay), and the CBD. We can assist with property across Greater Sydney for investment purchases." },
  { q: "What is your auction clearance rate?", a: "We have achieved a 98% clearance rate across 500+ auctions over the past 5 years — significantly above the Sydney-wide average. We attribute this to rigorous buyer qualification during the campaign and precision pricing so we attract genuine, competitive bidders on auction day." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">FAQs</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900" style={{ fontFamily: "var(--font-display)" }}>Frequently Asked</h2>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4, ease: "easeOut" as const }}
              className={`bg-white border rounded-2xl overflow-hidden transition-all duration-200 ${open === i ? "border-amber-200 shadow-md shadow-amber-100/50" : "border-slate-200"}`}>
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50 transition-colors">
                <span className="text-slate-900 font-bold text-sm sm:text-base leading-snug" style={{ fontFamily: "var(--font-display)" }}>{faq.q}</span>
                <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${open === i ? "bg-amber-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                  {open === i ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" as const }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed border-t border-slate-100 pt-4">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
