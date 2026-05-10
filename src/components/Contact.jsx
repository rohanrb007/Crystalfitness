import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <h2 className="text-5xl md:text-7xl font-black italic mb-8 leading-tight">
              GET IN <span className="text-neon-blue">TOUCH</span>
            </h2>
            <p className="text-xl text-white/50 mb-12">
              Have questions? Ready to transform? Reach out to our elite team 
              and we'll get you started on your journey.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-neon-blue group-hover:bg-neon-blue group-hover:text-black transition-all">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-white/40 mb-1 font-bold">Location</h4>
                  <p className="text-lg font-bold italic">Floor no 2, Shantai City Centre, Rajgurav Colony, Talegaon Dabhade R, Maharashtra 410507</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-neon-purple group-hover:bg-neon-purple group-hover:text-black transition-all">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-white/40 mb-1 font-bold">Phone</h4>
                  <p className="text-2xl font-black italic">+91 92700 68202</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-neon-blue group-hover:bg-neon-blue group-hover:text-black transition-all">
                  <MessageCircle size={28} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-white/40 mb-1 font-bold">WhatsApp</h4>
                  <p className="text-lg font-bold italic">Chat with our experts 24/7</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-16 flex gap-4">
              {['Instagram', 'Facebook', 'Youtube'].map((s) => (
                <a key={s} href="#" className="glass px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:text-neon-blue transition-all">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-card bg-white/[0.02] p-10 rounded-[2.5rem] border-white/10"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block font-bold">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-neon-blue outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block font-bold">Phone Number</label>
                  <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-neon-blue outline-none transition-all" placeholder="+91 00000 00000" />
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block font-bold">Select Program</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-neon-blue outline-none transition-all appearance-none">
                  <option>Weight Training</option>
                  <option>Fat Loss</option>
                  <option>Personal Training</option>
                  <option>CrossFit</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block font-bold">Your Message</label>
                <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-neon-blue outline-none transition-all h-32 resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button className="btn-primary w-full py-5 flex items-center justify-center gap-3 italic">
                SEND INQUIRY <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Map Embed (Placeholder look) */}
      <div className="container mx-auto px-6 mt-24">
        <div className="w-full h-[400px] rounded-[3rem] overflow-hidden glass border-white/10 relative group">
          <div className="absolute inset-0 bg-neon-blue/5 z-10 group-hover:bg-transparent transition-all pointer-events-none" />
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3778.683515484251!2d73.674!3d18.730!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7f8!2sCrystal%20Fitness!5e0!3m2!1sen!2sin!4v1" 
            className="w-full h-full border-0 grayscale invert contrast-125 opacity-70 group-hover:grayscale-0 group-hover:invert-0 group-hover:opacity-100 transition-all duration-700"
            allowFullScreen="" 
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
