import { Link } from "react-router-dom";
import { Facebook, Mail, Phone, MapPin } from "lucide-react";
import { cn } from "../lib/utils";

export const Logo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 60" className={cn("fill-current text-[#F2F2F2] aspect-auto", className)} preserveAspectRatio="xMidYMid meet">
    <text x="100" y="38" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="42" letterSpacing="0.1em" className="uppercase">GRR</text>
    <path d="M25 50 L 50 50" stroke="currentColor" strokeWidth="1" />
    <text x="100" y="53.5" textAnchor="middle" fontFamily="sans-serif" fontSize="7" letterSpacing="0.25em" className="uppercase font-light">Garden Route Resin</text>
    <path d="M150 50 L 175 50" stroke="currentColor" strokeWidth="1" />
  </svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] pt-20 pb-10 border-t border-white/5 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="flex flex-col">
          <Link to="/" className="flex items-center gap-3 mb-6">
            <Logo className="w-32 md:w-40" />
          </Link>
          <p className="text-white/60 text-sm font-light leading-relaxed mb-6">
            Premium resin and epoxy flooring solutions designed for durability, style, and high-end performance.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://www.facebook.com/tiaan.niehaus.5" target="_blank" rel="noopener noreferrer" className="p-2 border border-white/10 rounded-full text-white/60 hover:text-[#F2F2F2] hover:border-white/20 transition-colors">
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6">Services</h4>
          <ul className="flex flex-col gap-3">
            <li><Link to="/services" className="text-white/60 hover:text-[#F2F2F2] text-xs font-light transition-colors">Epoxy Flooring</Link></li>
            <li><Link to="/services" className="text-white/60 hover:text-[#F2F2F2] text-xs font-light transition-colors">Resin Floor Coatings</Link></li>
            <li><Link to="/services" className="text-white/60 hover:text-[#F2F2F2] text-xs font-light transition-colors">Decorative Finishes</Link></li>
            <li><Link to="/services" className="text-white/60 hover:text-[#F2F2F2] text-xs font-light transition-colors">Surface Preparation</Link></li>
            <li><Link to="/services" className="text-white/60 hover:text-[#F2F2F2] text-xs font-light transition-colors">Commercial & Industrial</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6">Company</h4>
          <ul className="flex flex-col gap-3">
            <li><Link to="/about" className="text-white/60 hover:text-[#F2F2F2] text-xs font-light transition-colors">About Us</Link></li>
            <li><Link to="/projects" className="text-white/60 hover:text-[#F2F2F2] text-xs font-light transition-colors">Our Projects</Link></li>
            <li><Link to="/contact" className="text-white/60 hover:text-[#F2F2F2] text-xs font-light transition-colors">Contact</Link></li>
            <li><Link to="/contact" className="text-white/60 hover:text-[#F2F2F2] text-xs font-light transition-colors">Get a Quote</Link></li>
          </ul>
        </div>

        <div>
           <h4 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6">Contact Info</h4>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3 text-white/60 text-xs font-light">
              <Phone size={16} className="text-slate-500 shrink-0 mt-0.5" />
              <span>+27 82 000 0000</span>
            </li>
            <li className="flex items-start gap-3 text-white/60 text-xs font-light">
              <Mail size={16} className="text-slate-500 shrink-0 mt-0.5" />
              <span>projects@grresin.co.za</span>
            </li>
            <li className="flex items-start gap-3 text-white/60 text-xs font-light">
              <MapPin size={16} className="text-slate-500 shrink-0 mt-0.5" />
              <span>123 Industrial Park,<br />Garden Route, South Africa</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-[10px] uppercase tracking-widest text-center md:text-left">
          &copy; {currentYear} Garden Route Resin. All rights reserved.
        </p>
        <div className="flex gap-4 text-[10px] uppercase tracking-widest text-slate-500">
          <Link to="/" className="hover:text-white/80 transition-colors">Privacy Policy</Link>
          <Link to="/" className="hover:text-white/80 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
