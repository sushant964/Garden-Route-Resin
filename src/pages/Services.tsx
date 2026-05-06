import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";

const services = [
  {
    id: "epoxy",
    title: "Epoxy Flooring",
    desc: "Durable, seamless, and perfect for homes, garages, and commercial spaces.",
    details: "Our core epoxy systems offer unparalleled mechanical strength and a brilliant, clean finish. Ideal for environments requiring a robust surface that is highly resistant to impact, chemicals, and daily abrasion.",
    img: "https://images.unsplash.com/photo-1541888086425-d81bb192a0e5?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "resin",
    title: "Resin Floor Coatings",
    desc: "High-quality coatings for protection and aesthetic appeal.",
    details: "Polyurethane and advanced resin coatings that provide phenomenal UV stability, flexibility, and scratch resistance. Perfect for high-end retail, showrooms, and spaces requiring a premium modern look.",
    img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "decorative",
    title: "Decorative Finishes",
    desc: "Metallic, flake, and custom design finishes.",
    details: "Transform ordinary floors into works of art. From the 3D depth of metallic epoxies to the textured durability of vinyl flake systems, we customize the look to match your precise aesthetic.",
    img: "https://images.unsplash.com/photo-1558442074-3c19857bc1dc?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "prep",
    title: "Surface Preparation",
    desc: "Grinding, leveling, and prepping for long-lasting results.",
    details: "A floor is only as good as its foundation. We utilize industrial planetary grinders and advanced dust-extraction systems to remove old coatings, repair cracks, and create the perfect substrate profile.",
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "commercial",
    title: "Commercial & Industrial Flooring",
    desc: "Heavy-duty flooring solutions for warehouses, factories, and retail spaces.",
    details: "Engineered systems designed to withstand forklift traffic, chemical exposure, and intense operational demands while strictly adhering to safety and hygiene compliance standards.",
    img: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&q=80&w=1200"
  }
];

export function Services() {
  return (
    <div className="w-full pt-32 pb-24">
      {/* Page Header */}
      <section className="px-6 md:px-12 mb-24 text-center max-w-4xl mx-auto border-b border-white/5 pb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-light text-5xl md:text-7xl mb-6 text-[#F2F2F2]"
        >
          Our Services.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg text-white/60 leading-relaxed font-light"
        >
          Specialized flooring systems engineered for environments where performance and aesthetics cannot be compromised.
        </motion.p>
      </section>

      {/* Services List */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto space-y-32">
        {services.map((service, index) => (
          <div key={service.id} className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
            {/* Image */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 aspect-[4/3] bg-[#0F0F0F] border border-white/5 relative group overflow-hidden"
            >
              <img 
                src={service.img} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale opacity-80"
              />
              <div className="absolute inset-0 bg-transparent transition-colors duration-500 rounded-sm"></div>
            </motion.div>
            
            {/* Content */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full lg:w-1/2 flex flex-col justify-center"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-slate-500 font-light text-xl block">0{index + 1}.</span>
                <div className="h-[1px] flex-grow bg-white/5"></div>
              </div>
              <h2 className="text-3xl md:text-4xl font-light text-[#F2F2F2] mb-6 tracking-tight">
                {service.title}
              </h2>
              <p className="text-lg text-white/60 font-light mb-4">
                {service.desc}
              </p>
              <p className="text-slate-500 text-sm font-light leading-relaxed mb-8">
                {service.details}
              </p>
              <Link 
                to="/projects" 
                className="inline-flex items-center gap-2 text-white/60 text-[10px] tracking-widest uppercase hover:text-[#F2F2F2] transition-colors self-start group/link border-b border-white/20 hover:border-white/60 pb-1"
              >
                View related projects <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        ))}
      </section>

      {/* Process Section */}
      <section className="mt-32 pt-24 pb-12 px-6 md:px-12 bg-[#0F0F0F] border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6">Workflow</h2>
          <h3 className="text-3xl md:text-5xl font-light text-[#F2F2F2] mb-6">Our Process</h3>
          <p className="text-white/60 text-sm font-light max-w-2xl mx-auto">A systematic approach to flawless floor installation.</p>
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {[
            { step: "01", title: "Consultation", desc: "Understanding your requirements, traffic levels, and aesthetic vision." },
            { step: "02", title: "Preparation", desc: "Diamond grinding and repairing substrate to ensure unbreakable adhesion." },
            { step: "03", title: "Application", desc: "Precise pouring and rolling of the multi-layer resin or epoxy system." },
            { step: "04", title: "Curing", desc: "Controlled curing time followed by final inspection for perfect quality." }
          ].map((s, i) => (
            <div key={i} className="bg-[#121212] p-8 relative overflow-hidden">
              <span className="absolute -top-4 -left-4 text-6xl font-light text-white/5 select-none z-0">{s.step}</span>
              <div className="relative z-10">
                <h4 className="text-lg font-light text-[#F2F2F2] mb-4">{s.title}</h4>
                <p className="text-slate-500 text-sm font-light">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-20">
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black text-[10px] uppercase tracking-widest font-semibold hover:bg-slate-200 transition-colors"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
