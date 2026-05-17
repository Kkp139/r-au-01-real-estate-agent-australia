"use client";
import { motion } from "framer-motion";
import { Phone, Mail, Award, TrendingUp } from "lucide-react";

const agents = [
  {
    name: "Sarah Mitchell",
    title: "Principal & Director",
    phone: "(02) 9123 4567",
    email: "sarah@premierkey.com.au",
    bio: "18 years in Sydney real estate. Specialises in the Eastern Suburbs premium market. Consistently ranked in the top 1% of agents nationally by REB.",
    sales: "$480M+",
    record: "Highest sale — $9.8M, Vaucluse",
    creds: ["REB Top 50", "REINSW Member", "Auctioneer"],
    gradient: "from-amber-400 to-amber-600",
  },
  {
    name: "James Thornton",
    title: "Senior Sales Agent",
    phone: "(02) 9123 4568",
    email: "james@premierkey.com.au",
    bio: "Inner West and Lower North Shore specialist with 12 years experience. Known for his transparent communication and record-breaking auction results.",
    sales: "$310M+",
    record: "320+ properties sold",
    creds: ["REINSW Member", "Buyers Advocate", "Licensed"],
    gradient: "from-blue-400 to-blue-600",
  },
  {
    name: "Anika Sharma",
    title: "Investment Specialist",
    phone: "(02) 9123 4569",
    email: "anika@premierkey.com.au",
    bio: "Dedicated investment property advisor. Former financial analyst bringing quantitative rigour to suburb selection, yield analysis, and portfolio strategy.",
    sales: "$180M+",
    record: "Avg. 7.2% yield achieved",
    creds: ["REINSW Member", "Finance Broker", "Portfolio Mgmt"],
    gradient: "from-violet-400 to-violet-600",
  },
  {
    name: "Marcus Webb",
    title: "Property Manager",
    phone: "(02) 9123 4570",
    email: "marcus@premierkey.com.au",
    bio: "Manages a portfolio of 140+ premium Sydney properties. Landlords trust Marcus for his proactive communication, meticulous tenant screening, and low vacancy rates.",
    sales: "140+ properties",
    record: "2.1% vacancy rate",
    creds: ["REINSW Member", "Licensed PM", "CPM Certified"],
    gradient: "from-green-400 to-green-600",
  },
];

export default function Agents() {
  return (
    <section id="agents" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Agents</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Meet the Team</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Experienced, licensed, and driven by results. Our agents are Sydney property specialists — not generalists.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {agents.map(({ name, title, phone, email, bio, sales, record, creds, gradient }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" as const }}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-xl font-black mb-4 shadow-lg`} style={{ fontFamily: "var(--font-display)" }}>
                {name.split(" ").map(w => w[0]).join("")}
              </div>
              <h3 className="text-slate-900 font-black text-base mb-0.5" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
              <p className="text-amber-600 font-bold text-xs mb-3">{title}</p>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{bio}</p>
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-4">
                <div className="flex items-center gap-1.5 mb-1">
                  <TrendingUp className="w-3.5 h-3.5 text-amber-600" />
                  <p className="text-amber-800 font-black text-base">{sales}</p>
                </div>
                <p className="text-amber-700 text-xs">{record}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {creds.map((c) => (
                  <span key={c} className="flex items-center gap-0.5 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
                    <Award className="w-2.5 h-2.5" /> {c}
                  </span>
                ))}
              </div>
              <div className="space-y-1.5 border-t border-slate-200 pt-3">
                <a href={`tel:${phone.replace(/\s|\(|\)/g, "")}`} className="flex items-center gap-2 text-slate-500 hover:text-amber-600 text-xs transition-colors">
                  <Phone className="w-3.5 h-3.5" /> {phone}
                </a>
                <a href={`mailto:${email}`} className="flex items-center gap-2 text-slate-500 hover:text-amber-600 text-xs transition-colors">
                  <Mail className="w-3.5 h-3.5" /> {email}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
