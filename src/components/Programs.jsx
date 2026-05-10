import React from 'react';
import { motion } from 'framer-motion';
import { 
  Dumbbell, Flame, Target, Zap, Activity, Target as TargetIcon, 
  Users, Award, Calendar, Heart, Shield, Star 
} from 'lucide-react';

const programs = [
  { icon: <Dumbbell />, title: 'Weight Training', desc: 'Master the iron with elite strength protocols.' },
  { icon: <Flame />, title: 'Fat Loss', desc: 'High-intensity metabolic conditioning.' },
  { icon: <TargetIcon />, title: 'Muscle Building', desc: 'Strategic hypertrophy for maximum gains.' },
  { icon: <Zap />, title: 'Functional Fit', desc: 'Real-world strength and athletic mobility.' },
  { icon: <Activity />, title: 'Conditioning', desc: 'Elite cardiovascular endurance training.' },
  { icon: <Activity />, title: 'HIIT Workouts', desc: 'Short bursts, massive metabolic impact.' },
  { icon: <Users />, title: 'Personal Training', desc: 'One-on-one coaching for elite results.' },
  { icon: <Award />, title: 'Zumba Classes', desc: 'High-energy dance fitness experience.' },
  { icon: <Heart />, title: 'Yoga Sessions', desc: 'Mindfulness meets physical excellence.' },
  { icon: <Shield />, title: 'CrossFit', desc: 'Ultimate test of strength and endurance.' },
  { icon: <Target />, title: 'Body Transformation', desc: 'Complete 90-day physical makeover.' },
  { icon: <Star />, title: 'Strength Coach', desc: 'Advanced powerlifting and mechanics.' },
];

const ProgramCard = ({ icon, title, desc, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -10, scale: 1.02 }}
    className="glass-card group"
  >
    <div className="w-14 h-14 bg-neon-blue/10 rounded-xl flex items-center justify-center mb-6 
                    group-hover:bg-neon-blue group-hover:text-black transition-all duration-500
                    shadow-[0_0_15px_rgba(0,242,255,0)] group-hover:shadow-[0_0_20px_rgba(0,242,255,0.5)]">
      {React.cloneElement(icon, { size: 28 })}
    </div>
    <h3 className="text-xl font-bold mb-3 italic tracking-tight">{title}</h3>
    <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
    <motion.div 
      className="mt-6 flex items-center gap-2 text-neon-blue font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
    >
      Learn More <Zap size={14} />
    </motion.div>
  </motion.div>
);

const Programs = () => {
  return (
    <section id="programs" className="py-24 bg-dark-lighter relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-neon-purple font-bold tracking-[0.3em] uppercase block mb-4"
          >
            Elite Training Protocols
          </motion.span>
          <h2 className="text-5xl md:text-6xl font-black italic">
            WORLD-CLASS <span className="text-neon-blue">PROGRAMS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((p, i) => (
            <ProgramCard key={i} {...p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
