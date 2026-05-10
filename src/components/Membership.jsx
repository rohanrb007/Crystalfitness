import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Zap, MessageCircle } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    prices: { monthly: '1,999', quarterly: '5,499', yearly: '18,999' },
    features: ['Standard Gym Access', 'Locker Facility', 'Basic Workout Plan', 'General Assistance'],
    accent: 'white'
  },
  {
    name: 'Pro Athlete',
    prices: { monthly: '3,999', quarterly: '10,499', yearly: '36,999' },
    features: ['Unlimited Gym Access', 'All Group Classes', 'Personalized Nutrition', 'Monthly Progress Review', 'Priority Locker'],
    popular: true,
    accent: 'neon-blue'
  },
  {
    name: 'Elite VIP',
    prices: { monthly: '5,999', quarterly: '15,999', yearly: '55,999' },
    features: ['24/7 Priority Access', '1-on-1 Personal Trainer', 'Premium Supplement Plan', 'Physiotherapy Sessions', 'VIP Recovery Lounge'],
    accent: 'neon-purple'
  }
];

const Membership = () => {
  const [period, setPeriod] = useState('monthly');

  return (
    <section id="membership" className="py-24 bg-dark relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black italic mb-8">
            MEMBERSHIP <span className="text-neon-blue">PLANS</span>
          </h2>
          
          {/* Toggle */}
          <div className="inline-flex items-center p-1 bg-white/5 rounded-full border border-white/10 mb-12">
            {['monthly', 'quarterly', 'yearly'].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-8 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  period === p ? 'bg-neon-blue text-black shadow-[0_0_15px_rgba(0,242,255,0.5)]' : 'text-white/50 hover:text-white'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card relative flex flex-col ${plan.popular ? 'border-neon-blue/50 scale-105 z-10 shadow-[0_0_30px_rgba(0,242,255,0.1)]' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-blue text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-black italic mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-sm font-bold text-white/50">₹</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={period}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-5xl font-black italic"
                  >
                    {plan.prices[period]}
                  </motion.span>
                </AnimatePresence>
                <span className="text-xs font-bold text-white/50 uppercase tracking-widest">/ {period}</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-white/70">
                    <Check size={18} className="text-neon-blue shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a 
                href={`https://wa.me/919270068202?text=I'm interested in the ${plan.name} ${period} plan`} 
                target="_blank"
                className={`w-full py-4 rounded-xl font-black italic text-center transition-all flex items-center justify-center gap-2 ${
                  plan.popular ? 'bg-neon-blue text-black hover:shadow-[0_0_20px_rgba(0,242,255,0.5)]' : 'bg-white/5 border border-white/10 hover:bg-white/10'
                }`}
              >
                JOIN NOW <MessageCircle size={18} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Membership;
