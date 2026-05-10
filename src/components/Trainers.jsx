import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const trainers = [
  {
    name: 'Vikram Singh',
    role: 'Head Strength Coach',
    image: '/luxury_gym_trainer_1778432269046.png',
    certs: 'NSCA-CSCS, PN-L2',
  },
  {
    name: 'Neha Sharma',
    role: 'Transformation Expert',
    image: '/hero_fitness_athlete_1778432229318.png', // Using existing assets as placeholders
    certs: 'ACE Certified, Nutritionist',
  },
  {
    name: 'Rahul Mehta',
    role: 'Functional Specialist',
    image: '/workout_video_placeholder_1778432288060.png',
    certs: 'CrossFit L2, Mobility Pro',
  }
];

const TrainerCard = ({ trainer, i }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay: i * 0.1 }}
    className="group relative overflow-hidden rounded-3xl"
  >
    <div className="aspect-[3/4] overflow-hidden">
      <img 
        src={trainer.image} 
        alt={trainer.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
    </div>

    <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
      <div className="text-neon-blue font-bold tracking-widest text-[10px] uppercase mb-1">{trainer.certs}</div>
      <h3 className="text-2xl font-black italic mb-1">{trainer.name}</h3>
      <p className="text-white/60 text-sm mb-4">{trainer.role}</p>
      
      <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-neon-blue hover:text-black transition-all">
          <Instagram size={18} />
        </a>
        <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-neon-blue hover:text-black transition-all">
          <Twitter size={18} />
        </a>
        <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-neon-blue hover:text-black transition-all">
          <Linkedin size={18} />
        </a>
      </div>
    </div>

    {/* Glow Effect */}
    <div className="absolute inset-0 border-2 border-transparent group-hover:border-neon-blue/30 rounded-3xl transition-colors duration-500 pointer-events-none" />
  </motion.div>
);

const Trainers = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-neon-blue font-bold tracking-[0.3em] uppercase block mb-4">Elite Coaching Staff</span>
            <h2 className="text-5xl md:text-6xl font-black italic">
              MEET THE <span className="text-neon-purple">EXPERTS</span>
            </h2>
          </div>
          <p className="text-white/50 max-w-sm text-right">
            Our trainers are world-class professionals dedicated to pushing you beyond your limits.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((t, i) => (
            <TrainerCard key={i} trainer={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
