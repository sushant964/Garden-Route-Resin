import { motion } from "motion/react";
import { Mail, Phone, MapPin, Facebook, ArrowRight } from "lucide-react";

export function Contact() {
  return (
    <div className="w-full pt-32 pb-24">
      {/* Header */}
      <section className="px-6 md:px-12 mb-20 text-center max-w-4xl mx-auto border-b border-white/5 pb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-light text-5xl md:text-7xl mb-6 text-[#F2F2F2]"
        >
          Let's Transform Your Floor.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/60 text-lg leading-relaxed font-light"
        >
          Get in touch with our team of flooring experts. We're ready to discuss your project requirements and provide a detailed quote.
        </motion.p>
      </section>

      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-24">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2 space-y-12"
          >
            <div>
              <h3 className="text-[10px] text-slate-500 font-semibold mb-6 uppercase tracking-[0.3em]">Contact Details</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <Phone className="text-slate-500 shrink-0 mt-1" size={16} />
                  <div>
                    <p className="font-light text-[#F2F2F2] mb-1 text-sm">Call Us</p>
                    <p className="text-white/40 text-sm font-light">+27 (0) 555 0123</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="text-slate-500 shrink-0 mt-1" size={16} />
                  <div>
                    <p className="font-light text-[#F2F2F2] mb-1 text-sm">Email</p>
                    <p className="text-white/40 text-sm font-light">info@gardenrouteresin.co.za</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin className="text-slate-500 shrink-0 mt-1" size={16} />
                  <div>
                    <p className="font-light text-[#F2F2F2] mb-1 text-sm">Location</p>
                    <p className="text-white/40 text-sm font-light">123 Industrial Park, Garden Route, South Africa</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] text-slate-500 font-semibold mb-6 uppercase tracking-[0.3em]">Business Hours</h3>
              <ul className="space-y-3 text-white/40 text-sm font-light">
                <li className="flex justify-between"><span>Monday - Friday</span> <span className="text-[#F2F2F2]">8:00 AM - 5:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday</span> <span className="text-[#F2F2F2]">9:00 AM - 2:00 PM</span></li>
                <li className="flex justify-between"><span>Sunday</span> <span className="text-white/20">Closed</span></li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] text-slate-500 font-semibold mb-6 uppercase tracking-[0.3em]">Follow Us</h3>
              <a href="https://www.facebook.com/tiaan.niehaus.5" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-white/40 hover:text-[#F2F2F2] transition-colors text-sm font-light">
                <div className="w-10 h-10 border border-white/5 rounded-full flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors">
                  <Facebook size={16} />
                </div>
                <span>Facebook</span>
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3 bg-[#0F0F0F] border border-white/5 p-8 md:p-12"
          >
            <h2 className="text-xl font-light text-[#F2F2F2] mb-8">Send us a message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest pl-1">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-[#0A0A0A] border border-white/5 rounded-none px-4 py-3 text-white focus:outline-none focus:border-white/20 transition-colors text-sm font-light"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest pl-1">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full bg-[#0A0A0A] border border-white/5 rounded-none px-4 py-3 text-white focus:outline-none focus:border-white/20 transition-colors text-sm font-light"
                    placeholder="+27 82 000 0000"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest pl-1">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-[#0A0A0A] border border-white/5 rounded-none px-4 py-3 text-white focus:outline-none focus:border-white/20 transition-colors text-sm font-light"
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="service" className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest pl-1">Interested Service</label>
                <select 
                  id="service" 
                  className="w-full bg-[#0A0A0A] border border-white/5 rounded-none px-4 py-3 text-white focus:outline-none focus:border-white/20 transition-colors appearance-none text-sm font-light"
                >
                  <option>Epoxy Flooring</option>
                  <option>Resin Floor Coatings</option>
                  <option>Decorative Finishes</option>
                  <option>Surface Preparation</option>
                  <option>Commercial / Industrial</option>
                  <option>Other / Not Sure</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest pl-1">Project Details</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full bg-[#0A0A0A] border border-white/5 rounded-none px-4 py-3 text-white focus:outline-none focus:border-white/20 transition-colors resize-none text-sm font-light"
                  placeholder="Tell us about your space, dimensions, current floor condition..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full px-8 py-4 bg-white text-black text-[10px] uppercase tracking-widest font-semibold hover:bg-slate-200 transition-colors mt-4"
              >
                Submit Request
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
