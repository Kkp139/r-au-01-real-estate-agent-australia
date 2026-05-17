"use client";
import { motion } from "framer-motion";
import { Home, Gavel, Search, TrendingUp, Building2, FileText, Camera, BarChart3 } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential Sales",
    desc: "End-to-end sales management from appraisal to settlement. Our proven 7-step marketing system consistently achieves premium prices for Sydney vendors.",
    tags: ["Houses", "Units", "Townhouses"],
    color: "bg-amber-100 text-amber-700",
    hover: "group-hover:border-amber-200",
  },
  {
    icon: Gavel,
    title: "Auction Campaigns",
    desc: "Sydney's most active auctioneers. Our 98% clearance rate across 500+ auctions is the proof — competitive bidding consistently beats private treaty prices.",
    tags: ["On-site", "In-rooms", "Online"],
    color: "bg-orange-100 text-orange-700",
    hover: "group-hover:border-orange-200",
  },
  {
    icon: Search,
    title: "Buyer Advocacy",
    desc: "Let us find and negotiate your next property purchase. Access off-market listings, expert due diligence, and fearless negotiation on your behalf.",
    tags: ["Off-market", "Due diligence", "Negotiation"],
    color: "bg-blue-100 text-blue-700",
    hover: "group-hover:border-blue-200",
  },
  {
    icon: TrendingUp,
    title: "Investment Properties",
    desc: "Strategic investment property acquisition. We analyse rental yields, capital growth potential, and tax implications to identify your best opportunities.",
    tags: ["Yield analysis", "Growth suburbs", "Portfolio"],
    color: "bg-green-100 text-green-700",
    hover: "group-hover:border-green-200",
  },
  {
    icon: Building2,
    title: "Property Management",
    desc: "Full-service property management for landlords. Tenant screening, rent collection, maintenance coordination, and compliance — completely hands-off.",
    tags: ["Leasing", "Rent roll", "Compliance"],
    color: "bg-violet-100 text-violet-700",
    hover: "group-hover:border-violet-200",
  },
  {
    icon: Camera,
    title: "Premium Marketing",
    desc: "Professional photography, videography, 3D virtual tours, drone footage, and prominent placement on Domain, realestate.com.au, and social channels.",
    tags: ["Photography", "Video", "3D Tours"],
    color: "bg-rose-100 text-rose-700",
    hover: "group-hover:border-rose-200",
  },
  {
    icon: BarChart3,
    title: "Free Appraisals",
    desc: "Accurate, data-driven property appraisals at no charge. We provide a detailed comparable sales report and our honest price opinion — no obligation.",
    tags: ["Market data", "Comparables", "Free"],
    color: "bg-teal-100 text-teal-700",
    hover: "group-hover:border-teal-200",
  },
  {
    icon: FileText,
    title: "Off-the-Plan Sales",
    desc: "Specialist off-the-plan and new development sales. We manage developer projects from project launch and display suite to final settlement.",
    tags: ["Developments", "Projects", "Apartments"],
    color: "bg-indigo-100 text-indigo-700",
    hover: "group-hover:border-indigo-200",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">What We Do</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Full-Service Real Estate</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Whether you are selling, buying, or investing — we have the expertise, network, and marketing power to deliver outstanding results.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, title, desc, tags, color, hover }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: "easeOut" as const }}
              className={`group bg-white border border-slate-200 ${hover} rounded-2xl p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300`}>
              <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-slate-900 font-bold text-base mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((t) => <span key={t} className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
