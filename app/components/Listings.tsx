"use client";
import { motion } from "framer-motion";
import { Bed, Bath, Car, MapPin, TrendingUp, Tag } from "lucide-react";

const listings = [
  {
    status: "Sold",
    statusColor: "bg-green-100 text-green-700",
    address: "42 Centennial Ave, Paddington",
    suburb: "Paddington NSW 2021",
    price: "$3,850,000",
    result: "Sold $310,000 above reserve",
    beds: 4, baths: 3, cars: 2,
    type: "Terrace",
    days: "14 days",
    gradient: "from-amber-50 to-orange-50",
    border: "border-amber-200",
  },
  {
    status: "For Sale",
    statusColor: "bg-amber-100 text-amber-700",
    address: "12/88 New South Head Rd, Edgecliff",
    suburb: "Edgecliff NSW 2027",
    price: "Guide $1,650,000+",
    result: "Auction 15 June",
    beds: 3, baths: 2, cars: 1,
    type: "Apartment",
    days: "Launching now",
    gradient: "from-blue-50 to-indigo-50",
    border: "border-blue-200",
  },
  {
    status: "Sold",
    statusColor: "bg-green-100 text-green-700",
    address: "7 View St, Woollahra",
    suburb: "Woollahra NSW 2025",
    price: "$6,200,000",
    result: "Record street price",
    beds: 5, baths: 4, cars: 2,
    type: "House",
    days: "21 days",
    gradient: "from-violet-50 to-purple-50",
    border: "border-violet-200",
  },
];

export default function Listings() {
  return (
    <section id="listings" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Featured Properties</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Recent Listings & Results</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Every property is different. Every campaign is bespoke. Every result speaks for itself.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {listings.map(({ status, statusColor, address, suburb, price, result, beds, baths, cars, type, days, gradient, border }, i) => (
            <motion.div key={address} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" as const }}
              className={`bg-gradient-to-br ${gradient} border ${border} rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
              {/* Property image placeholder */}
              <div className="h-48 bg-gradient-to-br from-slate-200 to-slate-300 relative flex items-center justify-center">
                <div className="text-slate-400 text-4xl font-black" style={{ fontFamily: "var(--font-display)" }}>PK</div>
                <span className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full ${statusColor}`}>{status}</span>
                <span className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full bg-white/90 text-slate-700">{type}</span>
              </div>
              <div className="p-5">
                <h3 className="text-slate-900 font-black text-base mb-0.5" style={{ fontFamily: "var(--font-display)" }}>{address}</h3>
                <div className="flex items-center gap-1 mb-3">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <p className="text-slate-400 text-xs">{suburb}</p>
                </div>
                <div className="flex items-center gap-4 mb-4 text-slate-600 text-sm">
                  <span className="flex items-center gap-1"><Bed className="w-4 h-4" /> {beds}</span>
                  <span className="flex items-center gap-1"><Bath className="w-4 h-4" /> {baths}</span>
                  <span className="flex items-center gap-1"><Car className="w-4 h-4" /> {cars}</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/60 pt-3">
                  <div>
                    <p className="text-slate-900 font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>{price}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <TrendingUp className="w-3 h-3 text-green-600" />
                      <p className="text-green-700 text-xs font-bold">{result}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 text-xs">
                    <Tag className="w-3 h-3" /> {days}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="#contact" className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white px-7 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-amber-600/20">
            Get My Free Appraisal
          </a>
        </div>
      </div>
    </section>
  );
}
