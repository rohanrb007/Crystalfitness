import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sameer Kulkarni',
    role: 'Business Owner',
    text: 'Crystal Fitness is easily the best gym in Talegaon. The equipment is world-class and the atmosphere is pure motivation.',
    rating: 5
  },
  {
    name: 'Pooja Deshmukh',
    role: 'IT Professional',
    text: 'The trainers here actually know what they are doing. My transformation journey has been incredible thanks to Neha.',
    rating: 5
  },
  {
    name: 'Rohan Patil',
    role: 'Athlete',
    text: 'Futuristic design, elite crowd, and serious training. This is where champions are made.',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 relative bg-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-neon-blue font-bold tracking-[0.3em] uppercase block mb-4">Client Success Stories</span>
          <h2 className="text-5xl md:text-6xl font-black italic">
            ELITE <span className="text-neon-purple">TESTIMONIALS</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card relative"
            >
              <Quote className="absolute top-6 right-6 text-neon-blue/20" size={40} />
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#00f2ff" className="text-neon-blue" />
                ))}
              </div>
              <p className="text-white/70 italic mb-8 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-neon-purple/20 flex items-center justify-center font-black text-neon-purple">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold italic">{t.name}</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
