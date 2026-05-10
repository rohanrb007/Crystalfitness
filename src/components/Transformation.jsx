import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Transformation = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(x, 0), 100));
  };

  return (
    <section className="py-24 bg-dark-lighter">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-6xl font-black italic mb-16">
          PROVEN <span className="text-neon-blue">RESULTS</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Before/After Slider */}
          <div 
            className="relative aspect-video rounded-3xl overflow-hidden cursor-ew-resize border border-white/10 group"
            onMouseMove={handleMove}
            onTouchMove={(e) => handleMove(e.touches[0])}
          >
            {/* After Image */}
            <img 
              src="/transformation_success_1778432250354.png" 
              alt="After" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Before Image (Clipped) */}
            <div 
              className="absolute inset-0 w-full h-full overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img 
                src="/hero_fitness_athlete_1778432229318.png" 
                alt="Before" 
                className="absolute inset-0 w-full h-full object-cover grayscale"
              />
              <div className="absolute top-4 left-4 glass px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Before</div>
            </div>
            
            <div className="absolute top-4 right-4 glass px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-neon-blue">After</div>

            {/* Slider Line */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-neon-blue shadow-[0_0_15px_rgba(0,242,255,1)] z-10"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full flex items-center justify-center border-neon-blue shadow-[0_0_15px_rgba(0,242,255,0.5)]">
                <div className="flex gap-1">
                  <div className="w-1 h-3 bg-neon-blue rounded-full" />
                  <div className="w-1 h-3 bg-neon-blue rounded-full" />
                </div>
              </div>
            </div>
          </div>

          <div className="text-left">
            <div className="space-y-8">
              <div className="glass-card">
                <h4 className="text-xl font-bold italic text-neon-blue mb-2">90-DAY SHRED</h4>
                <p className="text-white/60">"The environment at Crystal Fitness is unmatched. The trainers pushed me to levels I never thought possible. Lost 15kg of fat and gained lean muscle."</p>
                <div className="mt-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10" />
                  <div>
                    <div className="font-bold">Aditya R.</div>
                    <div className="text-xs text-white/40 uppercase">Elite Member</div>
                  </div>
                </div>
              </div>
              <div className="glass-card">
                <h4 className="text-xl font-bold italic text-neon-purple mb-2">MUSCLE GAIN</h4>
                <p className="text-white/60">"I've been to many gyms, but the science-based approach here is different. 8 months of consistency and expert guidance changed my life."</p>
                <div className="mt-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10" />
                  <div>
                    <div className="font-bold">Sneha K.</div>
                    <div className="text-xs text-white/40 uppercase">Elite Member</div>
                  </div>
                </div>
              </div>
            </div>
            
            <a href="https://wa.me/919270068202" className="btn-primary mt-12 inline-flex items-center gap-2">
              Start Your Journey Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Transformation;
