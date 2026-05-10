import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube, Send, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="pt-24 pb-12 bg-dark-lighter relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-neon-blue rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.5)]">
                <span className="text-black font-black text-xl italic">CF</span>
              </div>
              <span className="text-2xl font-black tracking-tighter italic">
                CRYSTAL <span className="text-neon-blue">FITNESS</span>
              </span>
            </div>
            <p className="text-white/40 leading-relaxed mb-8">
              Talegaon's premier destination for elite fitness. 
              We combine futuristic technology with proven 
              training methods to deliver world-class results.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-neon-blue hover:text-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-white">Explore</h4>
            <ul className="space-y-4">
              {['About', 'Programs', 'Tools', 'Membership', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/40 hover:text-neon-blue transition-colors flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-neon-blue group-hover:w-4 transition-all"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-white">Contact</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 text-white/40">
                <MapPin className="text-neon-blue shrink-0" size={20} />
                <span className="text-sm">Floor no 2, Shantai City Centre, Rajgurav Colony, Talegaon Dabhade R, Maharashtra 410507</span>
              </li>
              <li className="flex gap-4 text-white/40">
                <Phone className="text-neon-purple shrink-0" size={20} />
                <span className="text-sm font-bold">+91 92700 68202</span>
              </li>
              <li className="flex gap-4 text-white/40">
                <Send className="text-neon-blue shrink-0" size={20} />
                <span className="text-sm">info@crystalfitness.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-white">Elite Updates</h4>
            <p className="text-sm text-white/40 mb-6">Get training tips and exclusive offers.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-neon-blue outline-none transition-all pr-12"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-neon-blue hover:scale-110 transition-transform">
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/30 uppercase tracking-widest font-bold">
            &copy; {new Date().getFullYear()} CRYSTAL FITNESS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-black italic">
            <a href="#" className="hover:text-neon-blue">Privacy Policy</a>
            <a href="#" className="hover:text-neon-blue">Terms of Service</a>
          </div>
          <p className="text-xs text-white/40 font-bold">
            Developed by <span className="text-neon-blue italic">rohan..</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
