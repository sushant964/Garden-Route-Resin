import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { Logo } from "./Footer";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-6 md:px-12",
        isScrolled || mobileMenuOpen
          ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 relative z-50">
          <Logo className="w-28 md:w-36" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-light">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            const isHome = location.pathname === "/" && link.path === "/";
            const isReallyActive =
              isActive || (link.path !== "/" && location.pathname.startsWith(link.path));

            return (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "relative transition-colors duration-300",
                  isReallyActive ? "text-[#F2F2F2] border-b border-[#F2F2F2] pb-1" : "text-white/60 hover:text-[#F2F2F2] pb-1"
                )}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            to="/contact"
            className="ml-4 px-6 py-3 bg-white text-black text-[10px] uppercase tracking-widest font-semibold hover:bg-slate-200 transition-colors duration-300 rounded-sm"
          >
            Get a Quote
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 -mr-2 text-zinc-300 relative z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-zinc-950 border-b border-zinc-800/50 shadow-2xl md:hidden overflow-hidden"
          >
            <nav className="flex flex-col py-4 px-6 gap-4">
              {links.map((link) => {
                const isActive = location.pathname === link.path;
                const isReallyActive =
                  isActive || (link.path !== "/" && location.pathname.startsWith(link.path));
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      "text-lg font-medium py-2 transition-colors duration-200",
                      isReallyActive ? "text-white" : "text-zinc-400"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Link
                to="/contact"
                className="mt-4 px-5 py-3 bg-white text-zinc-950 text-center font-semibold text-lg hover:bg-zinc-200 transition-colors duration-300 rounded-sm"
              >
                Get a Quote
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
