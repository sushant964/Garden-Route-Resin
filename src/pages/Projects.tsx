import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  { img: "https://images.unsplash.com/photo-1541888086425-d81bb192a0e5?auto=format&fit=crop&q=80&w=800", title: "Industrial Warehouse", tag: "Commercial Epoxy" },
  { img: "https://images.unsplash.com/photo-1517646287270-a5a9ca602f5c?auto=format&fit=crop&q=80&w=800", title: "Luxury Auto Garage", tag: "High-Gloss Resin" },
  { img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800", title: "Modern Kitchen", tag: "Seamless Polyurethane" },
  { img: "https://images.unsplash.com/photo-1558442074-3c19857bc1dc?auto=format&fit=crop&q=80&w=800", title: "Retail Showroom", tag: "Metallic Finish" },
  { img: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&q=80&w=800", title: "Brewery Production Floor", tag: "Chemical Resistant" },
  { img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800", title: "Corporate Office Gallery", tag: "Matte Resin" },
];

export function Projects() {
  return (
    <div className="w-full pt-32 pb-24">
      {/* Header */}
      <section className="px-6 md:px-12 mb-20 text-center max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-light text-5xl md:text-7xl mb-6 text-[#F2F2F2]"
        >
          Our Portfolio.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/60 text-lg leading-relaxed font-light"
        >
          Explore a selection of our premium flooring installations across residential, commercial, and industrial spaces.
        </motion.p>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-12 max-w-[1400px] mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative aspect-[4/5] bg-[#121212] overflow-hidden"
            >
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale opacity-60 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent flex flex-col justify-end p-8">
                <p className="text-slate-500 font-light text-[10px] uppercase tracking-widest mb-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {project.tag}
                </p>
                <h3 className="text-[#F2F2F2] font-light text-2xl">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Before / After */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-20 bg-[#0F0F0F] border border-white/5 p-8 md:p-16">
        <div className="text-center mb-12">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6">Detail</h2>
          <h3 className="text-3xl md:text-5xl font-light text-[#F2F2F2] mb-4">The Transformation</h3>
          <p className="text-white/60 text-sm font-light">See the difference professional preparation and application makes.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px items-center bg-white/5 border border-white/5 p-1 pt-px pb-px">
          <div className="relative aspect-video bg-[#121212]">
            <span className="absolute top-4 left-4 bg-[#0A0A0A]/50 backdrop-blur-md border border-white/10 text-white/60 text-[10px] px-3 py-1 uppercase tracking-widest z-20">Before</span>
            <img src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800" alt="Before" className="w-full h-full object-cover grayscale opacity-80" />
          </div>
          <div className="relative aspect-video bg-[#121212]">
            <span className="absolute top-4 left-4 bg-white text-black text-[10px] px-3 py-1 uppercase tracking-widest z-20 font-semibold">After</span>
            <img src="https://images.unsplash.com/photo-1541888086425-d81bb192a0e5?auto=format&fit=crop&q=80&w=800" alt="After" className="w-full h-full object-cover opacity-90" />
          </div>
        </div>
      </section>

      <div className="text-center">
        <Link 
          to="/contact" 
           className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black text-[10px] uppercase tracking-widest font-semibold hover:bg-slate-200 transition-colors"
        >
          Ready for your transformation?
        </Link>
      </div>
    </div>
  );
}
