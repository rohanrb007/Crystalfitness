import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, MessageCircle, ChevronRight, Menu, X, Dumbbell, Gift
} from 'lucide-react';

// Import Components
import Programs from './components/Programs';
import Calculators from './components/Calculators';
import Transformation from './components/Transformation';
import Schedule from './components/Schedule';
import Trainers from './components/Trainers';
import Membership from './components/Membership';
import Testimonials from './components/Testimonials';
import Challenges from './components/Challenges';
import Contact from './components/Contact';
import Footer from './components/Footer';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-neon-blue rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.5)]">
            <span className="text-black font-black text-xl italic">CF</span>
          </div>
          <span className="text-2xl font-black tracking-tighter italic">
            CRYSTAL <span className="text-neon-blue">FITNESS</span>
          </span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8 font-medium">
          {['About', 'Programs', 'Tools', 'Membership', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="hover:text-neon-blue transition-colors relative group uppercase text-[10px] tracking-[0.2em] font-black"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-blue transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a href="https://wa.me/919270068202" target="_blank" className="btn-primary py-2 px-6 text-xs italic">
            Join Elite Circle
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full glass p-6 md:hidden flex flex-col gap-4 overflow-hidden"
          >
            {['About', 'Programs', 'Tools', 'Membership', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-lg font-black italic uppercase" 
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a href="https://wa.me/919270068202" className="btn-primary text-center italic">Join Now</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-transparent z-10" />
        <img 
          src="/hero_fitness_athlete_1778432229318.png" 
          alt="Crystal Fitness Athlete" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="text-neon-blue font-bold tracking-[0.3em] uppercase mb-4 block">
            The Pinnacle of Elite Fitness
          </span>
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter mb-6 leading-[0.9]">
            PUSH <span className="text-neon-blue drop-shadow-[0_0_15px_rgba(0,242,255,0.5)]">BEYOND</span> <br />
            YOUR <span className="text-neon-purple drop-shadow-[0_0_15px_rgba(188,19,254,0.5)]">LIMITS</span>
          </h1>
          <p className="text-xl text-white/70 mb-10 max-w-xl">
            Experience world-class training in a futuristic luxury environment. 
            Elite coaching, pro-grade equipment, and a community built for champions.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="https://wa.me/919270068202" className="btn-primary flex items-center gap-2 italic">
              Join on WhatsApp <ChevronRight size={20} />
            </a>
            <a href="tel:9270068202" className="btn-outline italic">
              Call Now
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-black italic">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-neon-blue to-transparent" />
      </motion.div>
    </section>
  );
};

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [hasShownPopup, setHasShownPopup] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Exit intent logic
      if (e.clientY <= 10 && !hasShownPopup) {
        setShowExitPopup(true);
        setHasShownPopup(true);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [hasShownPopup]);

  return (
    <div className="min-h-screen selection:bg-neon-blue selection:text-black">
      {/* Custom Cursor */}
      <motion.div 
        className="custom-cursor hidden md:block"
        animate={{ x: mousePos.x - 10, y: mousePos.y - 10 }}
        transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.5 }}
      />
      <div 
        className="cursor-glow hidden md:block"
        style={{ left: mousePos.x, top: mousePos.y }}
      />

      <Navbar />
      
      <main>
        <Hero />
        
        {/* About Section */}
        <section id="about" className="py-24 relative overflow-hidden bg-dark">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-6xl font-black italic mb-8">
                  THE <span className="text-neon-blue">CRYSTAL</span> LEGACY
                </h2>
                <p className="text-lg text-white/60 mb-8 leading-relaxed italic">
                  Founded on the principles of discipline, elite performance, and luxury lifestyle, 
                  Crystal Fitness isn't just a gym—it's a transformation laboratory. 
                  We provide the environment, the tools, and the expertise. You provide the fire.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { label: 'Active Members', value: '1200+' },
                    { label: 'Transformations', value: '850+' },
                    { label: 'Expert Trainers', value: '25+' },
                    { label: 'Years Experience', value: '15+' },
                  ].map((stat, i) => (
                    <div key={i} className="glass-card text-center border-white/5 hover:border-neon-blue/30">
                      <div className="text-3xl font-black text-neon-blue italic">{stat.value}</div>
                      <div className="text-[10px] uppercase tracking-widest text-white/40 mt-1 font-bold">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square rounded-[3rem] overflow-hidden border border-white/10 relative shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                  <img 
                    src="/workout_video_placeholder_1778432288060.png" 
                    alt="Gym Environment" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                </div>
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute -top-10 -right-10 glass p-8 rounded-[2rem] hidden lg:block border-neon-blue/20"
                >
                  <Dumbbell className="text-neon-blue mb-2 drop-shadow-[0_0_10px_rgba(0,242,255,1)]" size={40} />
                  <div className="font-black italic text-lg uppercase tracking-widest">Elite Tech</div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        <Programs />
        <Calculators />
        <Transformation />
        <Schedule />
        <Challenges />
        <Trainers />
        <Membership />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      {/* Exit Intent Popup */}
      <AnimatePresence>
        {showExitPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card max-w-lg w-full p-10 relative border-neon-blue/30 shadow-[0_0_50px_rgba(0,242,255,0.2)]"
            >
              <button 
                onClick={() => setShowExitPopup(false)}
                className="absolute top-4 right-4 text-white/40 hover:text-white"
              >
                <X size={24} />
              </button>
              <div className="text-center">
                <div className="w-20 h-20 bg-neon-blue/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Gift className="text-neon-blue" size={40} />
                </div>
                <h3 className="text-3xl font-black italic mb-4 uppercase tracking-tighter">Wait! Don't Miss Out</h3>
                <p className="text-white/60 mb-8 italic">
                  Register in the next 10 minutes and get a <span className="text-neon-blue font-bold">FREE 3-DAY ELITE PASS</span> and 
                  personal body composition analysis.
                </p>
                <div className="flex flex-col gap-4">
                  <a href="https://wa.me/919270068202?text=I want to claim my Free 3-Day Pass" className="btn-primary py-4 italic">
                    Claim Free Trial Now
                  </a>
                  <button onClick={() => setShowExitPopup(false)} className="text-xs uppercase tracking-widest text-white/30 hover:text-white transition-colors font-bold">
                    No thanks, I'll pass on the elite experience
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating CTAs */}
      <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4">
        <motion.a 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="https://wa.me/919270068202" 
          target="_blank"
          className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.5)]"
        >
          <MessageCircle size={32} fill="white" className="text-[#25D366]" />
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="tel:9270068202" 
          className="w-16 h-16 bg-neon-blue rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,242,255,0.5)] text-black"
        >
          <Phone size={30} />
        </motion.a>
      </div>

      {/* Exit Intent Popup Placeholder (Logic could be added) */}
      <AnimatePresence>
        {/* Simple Popup Logic could go here */}
      </AnimatePresence>
    </div>
  );
}
