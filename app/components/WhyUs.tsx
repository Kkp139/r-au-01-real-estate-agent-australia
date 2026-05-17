"use client";
import { motion } from "framer-motion";
import { Zap, Users, BarChart3, Globe, Shield, HeartHandshake } from "lucide-react";

const reasons = [
  { icon: Zap, title: "Fastest Days on Market", desc: "Our average days-on-market is 14 — less than half the Sydney suburb average of 32. Speed means less disruption and stronger buyer competition.", color: "text-amber-600", bg: "bg-amber-100" },
  { icon: Users, title: "Genuine Buyer Database", desc: "12,000+ active buyer contacts in our proprietary database — pre-qualified, motivated, and actively searching. Many sales never need to go public.", color: "text-blue-600", bg: "bg-blue-100" },
  { icon: BarChart3, title: "Data-Driven Pricing", desc: "We use sold data, current listings, and predictive analytics to position your property for maximum competition — not guesswork or flattery.", color: "text-violet-600", bg: "bg-violet-100" },
  { icon: Globe, title: "Maximum Digital Reach", desc: "Prominent placement on realestate.com.au, Domain, and our own high-traffic website, plus targeted Facebook, Instagram, and Google campaigns.", color: "text-green-600", bg: "bg-green-100" },
  { icon: Shield, title: "Transparent at Every Step", desc: "Weekly campaign reports, honest feedback, and no hidden fees. You always know exactly what is happening with your property sale.", color: "text-rose-600", bg: "bg-rose-100" },
  { icon: HeartHandshake, title: "Post-Sale Support", desc: "Our relationship does not end at settlement. We assist with removalist recommendations, conveyancer referrals, and your next property search.", color: "text-teal-600", bg: "bg-teal-100" },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-[#0d1117] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#92400e15_0%,_transparent_70%)]" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Why PremierKey</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>The PremierKey Advantage</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Experience the difference of working with agents who are obsessed with achieving the best possible outcome for you.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, desc, color, bg }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-colors">
              <div className={`w-11 h-11 rounded-xl ${bg} ${color} flex items-center justify-center mb-4`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-white font-bold text-base mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
