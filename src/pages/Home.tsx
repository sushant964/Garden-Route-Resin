import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-[#0F0F0F]">
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-black to-slate-900 z-10"></div>
          <div className="absolute inset-0 mix-blend-overlay opacity-20" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)", backgroundSize: "40px 40px" }}></div>
          <img 
            src="https://images.unsplash.com/photo-1517646287270-a5a9ca602f5c?auto=format&fit=crop&q=80&w=2000" 
            alt="Premium Epoxy Flooring" 
            className="w-full h-full object-cover mix-blend-overlay"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 flex flex-col justify-end mt-16 pb-20 h-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mb-6 space-y-2 max-w-2xl"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-slate-500 block mb-6">Residential & Commercial</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight text-[#F2F2F2]">
              Seamless Floors.<br />
              <span className="italic font-serif text-slate-400">Built to Last.</span>
            </h1>
            <p className="max-w-md text-sm text-white/40 font-light leading-relaxed mt-4">
              Premium resin and epoxy flooring solutions designed for durability, style, and high-end performance in any environment.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 mt-8"
          >
            <Link 
              to="/contact" 
              className="w-fit px-8 py-4 bg-white text-black text-xs uppercase tracking-widest font-semibold hover:bg-slate-200 transition-colors"
            >
              Get a Quote
            </Link>
            <Link 
              to="/projects" 
              className="w-fit px-8 py-4 border border-white/10 text-[#F2F2F2] text-xs uppercase tracking-widest font-semibold hover:bg-white/5 transition-colors"
            >
              View Our Work
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-6 md:px-12 bg-[#121212] border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2">
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6">The Studio</h2>
            <h3 className="text-3xl md:text-5xl font-light mb-8 text-[#F2F2F2]">Mastering the Art of Resin Flooring.</h3>
            <p className="text-white/70 text-sm font-light leading-relaxed mb-8">
              Garden Route Resin is built on quality craftsmanship and attention to detail. We specialize in high-performance resin and epoxy flooring solutions that combine durability with modern design.
            </p>
            <div className="grid grid-cols-2 gap-8 border-t border-white/5 pt-8 mt-8">
              <div>
                <h4 className="text-4xl font-light text-[#F2F2F2] mb-2">10+</h4>
                <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">Years Experience</p>
              </div>
              <div>
                <h4 className="text-4xl font-light text-[#F2F2F2] mb-2">500+</h4>
                <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">Projects Completed</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 relative h-[500px]">
            <div className="absolute inset-4 border border-white/10 z-10 hidden md:block translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=1200" 
              alt="Epoxy Floor Install" 
              className="w-full h-full object-cover z-20 relative grayscale hover:grayscale-[0.5] transition-all duration-700"
            />
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 px-6 md:px-12 bg-[#0F0F0F] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-4 block">Services</span>
              <h2 className="font-light text-3xl md:text-5xl text-[#F2F2F2]">Flooring Solutions</h2>
            </div>
            <Link to="/services" className="group flex items-center gap-2 text-white/60 text-xs uppercase tracking-widest hover:text-[#F2F2F2] transition-colors border-b border-transparent hover:border-white/20 pb-1">
              All Services
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5">
            {[
              {
                title: "Epoxy Flooring",
                desc: "Durable, seamless, and perfect for homes, garages, and commercial spaces.",
                img: "https://images.unsplash.com/photo-1541888086425-d81bb192a0e5?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Resin Floor Coatings",
                desc: "High-quality coatings for superior protection and premium aesthetic appeal.",
                img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Commercial & Industrial",
                desc: "Heavy-duty flooring solutions for warehouses, factories, and retail spaces.",
                img: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&q=80&w=800"
              }
            ].map((service, i) => (
              <div key={i} className="group relative overflow-hidden bg-[#121212] aspect-[4/5] sm:aspect-auto sm:h-[400px]">
                <img src={service.img} alt={service.title} className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-all duration-700 grayscale" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent">
                  <h3 className="text-xl font-light text-[#F2F2F2] mb-3">{service.title}</h3>
                  <p className="text-white/60 text-sm font-light leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0 transform">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 md:px-12 bg-[#0A0A0A] border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-1/3">
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6">Advantage</h2>
            <h3 className="text-3xl md:text-5xl font-light text-[#F2F2F2] mb-6">Why Choose Us</h3>
            <p className="text-white/60 text-sm font-light leading-relaxed mb-8">
              We don't just pour floors; we engineer surfaces that stand the test of time, backed by rigorous prep work and premium materials.
            </p>
          </div>
          <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {[
              { title: "Premium Materials", desc: "We exclusively use industrial-grade resins and epoxies that resist UV yellowing, scratching, and chemical spills." },
              { title: "Meticulous Prep", desc: "90% of a floor's lifespan is determined by surface preparation. We diamond-grind every surface for maximum adhesion." },
              { title: "Seamless Finish", desc: "No grout lines, no joints. Just a perfectly smooth, hygienic surface that is incredibly easy to clean and maintain." },
              { title: "Custom Solutions", desc: "From subtle matte neutrals to high-gloss metallics, we tailor the finish to match your specific aesthetic vision." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <CheckCircle2 className="text-slate-500 shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="text-[#F2F2F2] font-light text-lg mb-2">{item.title}</h4>
                  <p className="text-white/40 text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 md:px-12 bg-[#0F0F0F] border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6">Reviews</h2>
          <h3 className="text-3xl md:text-4xl font-light text-[#F2F2F2] mb-16">Client Testimonials</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5 text-left">
            {[
              {
                text: "Garden Route Resin completely transformed our commercial warehouse. The epoxy finish is not only incredibly durable for our forklifts but looks absolutely premium.",
                author: "Mark T.",
                role: "Operations Manager"
              },
              {
                text: "Professional from start to finish. The team was meticulous with the grinding and preparation. Our home garage floor is now a showroom-quality surface.",
                author: "Sarah L.",
                role: "Homeowner"
              },
              {
                text: "We wanted a unique metallic resin for our restaurant dining area. The result exceeded our expectations. It's safe, stunning, and so easy to clean at night.",
                author: "David M.",
                role: "Restaurant Owner"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-[#121212] p-8 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-6 text-slate-500">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                  </div>
                  <p className="text-white/60 font-serif italic font-light mb-8 text-lg">"{testimonial.text}"</p>
                </div>
                <div>
                  <p className="text-[#F2F2F2] text-sm tracking-wide">{testimonial.author}</p>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 md:px-12 relative overflow-hidden bg-[#0A0A0A] border-t border-white/5">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1541888086425-d81bb192a0e5?auto=format&fit=crop&q=80&w=2000" alt="Texture" className="w-full h-full object-cover grayscale" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center border border-white/10 p-12 md:p-20 bg-[#0F0F0F] shadow-2xl">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6">Next Steps</h2>
          <h3 className="text-4xl md:text-5xl font-light text-[#F2F2F2] mb-6">Ready to Transform Your Space?</h3>
          <p className="text-white/60 text-sm font-light mb-10 max-w-2xl mx-auto leading-relaxed">
            Contact us today for a free consultation and quote. Our experts are ready to guide you to the perfect flooring solution.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black text-xs uppercase tracking-widest font-semibold hover:bg-slate-200 transition-colors rounded-sm"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
