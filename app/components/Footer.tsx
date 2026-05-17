import { KeyRound, Phone, Mail, MapPin, Clock } from "lucide-react";

const services = ["Residential Sales", "Auction Campaigns", "Buyer Advocacy", "Investment Properties", "Property Management", "Premium Marketing", "Free Appraisals", "Off-the-Plan Sales"];

export default function Footer() {
  return (
    <footer className="bg-[#07090f] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-amber-600 flex items-center justify-center"><KeyRound className="w-5 h-5 text-white" /></div>
              <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>Premier<span className="text-amber-400">Key</span></span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">Award-winning Sydney real estate agents. Residential sales, auctions, buyer advocacy, and property management across the Eastern Suburbs, Inner West, and North Shore.</p>
            <a href="tel:0291234567" className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors">
              <Phone className="w-4 h-4" /> (02) 9123 4567
            </a>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Services</h4>
            <ul className="space-y-2.5">{services.map((s) => <li key={s}><a href="#services" className="text-slate-400 hover:text-amber-400 text-sm transition-colors">{s}</a></li>)}</ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Our Areas</h4>
            <ul className="space-y-2.5">{["Eastern Suburbs", "Inner West", "Lower North Shore", "Sydney CBD", "South Sydney", "Sutherland Shire"].map((t) => <li key={t}><span className="text-slate-400 text-sm">{t}</span></li>)}</ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3"><Phone className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" /><a href="tel:0291234567" className="text-slate-400 hover:text-amber-400 text-sm">(02) 9123 4567</a></li>
              <li className="flex items-start gap-3"><Mail className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" /><a href="mailto:hello@premierkey.com.au" className="text-slate-400 hover:text-amber-400 text-sm">hello@premierkey.com.au</a></li>
              <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" /><span className="text-slate-400 text-sm">Level 8, 1 Martin Place<br />Sydney CBD NSW 2000</span></li>
              <li className="flex items-start gap-3"><Clock className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" /><span className="text-slate-400 text-sm">Mon–Fri 8am–6pm<br />Saturday 9am–4pm</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">© {new Date().getFullYear()} PremierKey Real Estate. All rights reserved. Sydney, NSW. Licensed Real Estate Agent.</p>
          <div className="flex flex-wrap items-center gap-4 text-slate-600 text-xs">
            <span>✓ Licensed Agent NSW</span><span>✓ REINSW Member</span><span>✓ 98% Auction Clearance</span><span>✓ 340+ Reviews</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
