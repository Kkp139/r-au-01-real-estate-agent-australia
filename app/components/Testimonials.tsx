"use client";
import { motion } from "framer-motion";
import { Star, Quote, TrendingUp } from "lucide-react";

const reviews = [
  { name: "David & Claire H.", suburb: "Paddington", rating: 5, text: "Sarah achieved $310,000 above our reserve at auction. We had 9 registered bidders. The campaign was flawless from photography to auction day. Could not be happier.", service: "Auction Sale", result: "+$310K above reserve", gradient: "from-amber-50 to-orange-50", border: "border-amber-200" },
  { name: "Raj P.", suburb: "Mosman", rating: 5, text: "Anika found us an investment property with 7.8% yield that was not publicly listed. Her market knowledge and negotiation saved us at least $80,000 off what we would have paid.", service: "Buyer Advocacy", result: "7.8% rental yield", gradient: "from-blue-50 to-indigo-50", border: "border-blue-200" },
  { name: "Karen L.", suburb: "Newtown", rating: 5, text: "James sold our Newtown terrace in 11 days — two weeks before Christmas when everyone said to wait. His buyer database is real. We got 6 offers and took the best one.", service: "Private Treaty", result: "11 days on market", gradient: "from-violet-50 to-purple-50", border: "border-violet-200" },
  { name: "Mike T.", suburb: "Pyrmont", rating: 5, text: "Marcus manages my 4 investment properties. I have not had a vacancy in 3 years and I never have to deal with maintenance issues myself. Best property manager in Sydney.", service: "Property Mgmt", result: "Zero vacancy 3 yrs", gradient: "from-green-50 to-teal-50", border: "border-green-200" },
  { name: "Sophie W.", suburb: "Surry Hills", rating: 5, text: "Set a new record price for the street. The professional photography and video made our apartment look incredible. We had over 90 groups through the open homes.", service: "Record Price", result: "New street record", gradient: "from-rose-50 to-pink-50", border: "border-rose-200" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Client Stories</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Results That Speak</h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}</div>
            <span className="text-slate-700 font-bold">4.9 / 5</span>
            <span className="text-slate-400 text-sm">· 340+ verified Google reviews</span>
          </div>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map(({ name, suburb, rating, text, service, result, gradient, border }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className={`bg-gradient-to-br ${gradient} border ${border} rounded-2xl p-6 relative`}>
              <Quote className="w-8 h-8 text-amber-200 absolute top-5 right-5 opacity-50" />
              <div className="flex gap-0.5 mb-3">{[...Array(rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4 font-medium">&ldquo;{text}&rdquo;</p>
              <div className="flex items-center gap-1.5 bg-white/60 rounded-xl px-3 py-2 mb-4">
                <TrendingUp className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                <p className="text-green-700 font-black text-xs">{result}</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-amber-600 flex items-center justify-center text-white text-sm font-black" style={{ fontFamily: "var(--font-display)" }}>{name[0]}</div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm">{name}</p>
                    <p className="text-slate-400 text-xs">{suburb}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full">{service}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
