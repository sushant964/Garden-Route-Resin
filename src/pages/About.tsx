import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function About() {
  return (
    <div className="w-full pt-32 pb-24">
      {/* Page Header */}
      <section className="px-6 md:px-12 mb-20 text-center max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-light text-5xl md:text-7xl mb-6 text-[#F2F2F2]"
        >
          Built on Quality.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/60 text-lg leading-relaxed font-light"
        >
          We specialize in high-performance resin and epoxy flooring solutions that combine unyielding durability with modern, industrial design.
        </motion.p>
      </section>

      {/* Main Content */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="aspect-square bg-[#0F0F0F] overflow-hidden relative border border-white/5"
          >
            <div className="absolute inset-0 bg-transparent mix-blend-multiply z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356f58?auto=format&fit=crop&q=80&w=1200" 
              alt="Our Process" 
              className="w-full h-full object-cover grayscale opacity-80"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6">Our Core</h2>
            <h3 className="text-3xl md:text-4xl font-light mb-8 text-[#F2F2F2]">Craftsmanship in Every Layer.</h3>
            <div className="space-y-6 text-white/60 font-light leading-relaxed text-sm">
              <p>
                Garden Route Resin is built on a foundation of quality craftsmanship and relentless attention to detail. We understand that a floor is the literal foundation of your space—it must withstand daily wear while maintaining a pristine appearance.
              </p>
              <p>
                Our goal is to deliver floors that are not only strong and long-lasting, but also visually stunning and incredibly easy to maintain. From the initial diamond grinding to the final protective topcoat, we refuse to cut corners.
              </p>
              <p>
                We work closely with each client—whether homeowner, architect, or facility manager—to ensure every project exactingly meets their operational requirements and elevates the aesthetic of their space.
              </p>
            </div>
            
            <div className="mt-12 flex gap-12 border-t border-white/5 pt-8">
              <div>
                <p className="text-4xl font-light text-[#F2F2F2] mb-1">Premium</p>
                <p className="text-slate-500 text-[10px] uppercase tracking-widest">Materials Only</p>
              </div>
              <div>
                <p className="text-4xl font-light text-[#F2F2F2] mb-1">Flawless</p>
                <p className="text-slate-500 text-[10px] uppercase tracking-widest">Execution</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="bg-[#0F0F0F] border border-white/5 p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 h-48 md:h-auto">
          <div>
            <h3 className="text-3xl font-light text-[#F2F2F2] mb-3">Discuss your project with us.</h3>
            <p className="text-white/60 font-light text-sm">Our team is ready to provide expert advice and a detailed estimate.</p>
          </div>
          <Link 
            to="/contact" 
            className="shrink-0 px-8 py-4 bg-white text-black text-[10px] uppercase tracking-widest font-semibold hover:bg-slate-200 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
