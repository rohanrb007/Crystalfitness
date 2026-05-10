import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Timer, Trophy, TrendingUp } from 'lucide-react';

const Challenges = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 8, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 relative bg-dark-lighter">
      <div className="container mx-auto px-6">
        <div className="glass-card bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 border-white/20 p-12 rounded-[3rem] relative overflow-hidden">
          {/* Decorative Particles */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-neon-blue/20 rounded-full blur-[100px]" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-neon-purple/20 rounded-full blur-[100px]" />

          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <span className="bg-neon-purple text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block">
                Active Challenge
              </span>
              <h2 className="text-5xl md:text-7xl font-black italic italic leading-[0.9] mb-8">
                30 DAY <span className="text-neon-blue">FAT LOSS</span> <br />
                CHALLENGE
              </h2>
              <p className="text-xl text-white/70 mb-10">
                Join the ultimate transformation contest. Exclusive diet plans, 
                personal coaching, and massive prizes for the top winners.
              </p>
              
              <div className="flex gap-4 mb-12">
                {[
                  { label: 'Days', val: timeLeft.days },
                  { label: 'Hours', val: timeLeft.hours },
                  { label: 'Mins', val: timeLeft.minutes },
                  { label: 'Secs', val: timeLeft.seconds },
                ].map((t, i) => (
                  <div key={i} className="text-center">
                    <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-2xl font-black italic border-neon-blue/30">
                      {t.val.toString().padStart(2, '0')}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-white/40 mt-2 font-bold">{t.label}</div>
                  </div>
                ))}
              </div>

              <a href="https://wa.me/919270068202" className="btn-primary flex items-center gap-2 w-fit">
                Join Challenge Now <Trophy size={20} />
              </a>
            </div>

            <div className="space-y-6">
              <div className="glass p-6 rounded-2xl border-neon-blue/20">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neon-blue text-black rounded-full flex items-center justify-center font-black">01</div>
                    <div className="font-bold">Rahul M.</div>
                  </div>
                  <div className="text-neon-blue font-black">-8.4 KG</div>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: '85%' }} className="bg-neon-blue h-full shadow-[0_0_10px_rgba(0,242,255,1)]" />
                </div>
              </div>
              
              <div className="glass p-6 rounded-2xl border-white/10 opacity-60">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/10 text-white rounded-full flex items-center justify-center font-black">02</div>
                    <div className="font-bold">Sneha P.</div>
                  </div>
                  <div className="text-white/60 font-black">-6.2 KG</div>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: '65%' }} className="bg-white/40 h-full" />
                </div>
              </div>

              <div className="text-center mt-8">
                <p className="text-xs text-white/30 uppercase tracking-[0.3em] font-bold">148 Other Participants</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Challenges;
