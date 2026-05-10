import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Flame, Droplet, Target, MessageCircle } from 'lucide-react';

const Calculators = () => {
  const [bmi, setBmi] = useState({ height: '', weight: '', result: null });
  const [calories, setCalories] = useState({ weight: '', activity: '1.55', result: null });
  const [water, setWater] = useState({ weight: '', result: null });

  const calcBMI = (e) => {
    e.preventDefault();
    const h = parseFloat(bmi.height) / 100;
    const w = parseFloat(bmi.weight);
    if (h > 0 && w > 0) {
      const res = (w / (h * h)).toFixed(1);
      setBmi({ ...bmi, result: res });
    }
  };

  const calcCalories = (e) => {
    e.preventDefault();
    const w = parseFloat(calories.weight);
    if (w > 0) {
      const res = Math.round(w * 24 * parseFloat(calories.activity));
      setCalories({ ...calories, result: res });
    }
  };

  const calcWater = (e) => {
    e.preventDefault();
    const w = parseFloat(water.weight);
    if (w > 0) {
      const res = (w * 0.033).toFixed(1);
      setWater({ ...water, result: res });
    }
  };

  return (
    <section id="tools" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black italic">
            FITNESS <span className="text-neon-purple">TOOLS</span>
          </h2>
          <p className="text-white/50 mt-4">Precision tools for your transformation journey.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* BMI Calculator */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="glass-card">
            <div className="flex items-center gap-3 mb-6">
              <Calculator className="text-neon-blue" />
              <h3 className="text-xl font-bold italic">BMI CALCULATOR</h3>
            </div>
            <form onSubmit={calcBMI} className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-widest text-white/40 mb-2 block">Height (cm)</label>
                <input 
                  type="number" 
                  value={bmi.height}
                  onChange={(e) => setBmi({...bmi, height: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-neon-blue outline-none transition-all"
                  placeholder="e.g. 175"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-white/40 mb-2 block">Weight (kg)</label>
                <input 
                  type="number" 
                  value={bmi.weight}
                  onChange={(e) => setBmi({...bmi, weight: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-neon-blue outline-none transition-all"
                  placeholder="e.g. 70"
                />
              </div>
              <button className="btn-primary w-full py-3 text-sm">Calculate BMI</button>
            </form>
            {bmi.result && (
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="mt-8 p-6 bg-neon-blue/10 rounded-xl border border-neon-blue/30 text-center">
                <div className="text-4xl font-black text-neon-blue">{bmi.result}</div>
                <div className="text-xs uppercase tracking-widest mt-2">Your BMI Score</div>
                <a href="https://wa.me/919270068202" className="mt-4 flex items-center justify-center gap-2 text-xs text-neon-blue font-bold">
                  CONSULT ON WHATSAPP <MessageCircle size={14} />
                </a>
              </motion.div>
            )}
          </motion.div>

          {/* Calorie Calculator */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card border-neon-purple/20">
            <div className="flex items-center gap-3 mb-6">
              <Flame className="text-neon-purple" />
              <h3 className="text-xl font-bold italic">MAINTENANCE CALORIES</h3>
            </div>
            <form onSubmit={calcCalories} className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-widest text-white/40 mb-2 block">Weight (kg)</label>
                <input 
                  type="number" 
                  value={calories.weight}
                  onChange={(e) => setCalories({...calories, weight: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-neon-purple outline-none transition-all"
                  placeholder="e.g. 70"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-white/40 mb-2 block">Activity Level</label>
                <select 
                  value={calories.activity}
                  onChange={(e) => setCalories({...calories, activity: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-neon-purple outline-none transition-all appearance-none"
                >
                  <option value="1.2">Sedentary</option>
                  <option value="1.375">Lightly Active</option>
                  <option value="1.55">Moderately Active</option>
                  <option value="1.725">Very Active</option>
                </select>
              </div>
              <button className="btn-outline w-full py-3 text-sm border-neon-purple hover:bg-neon-purple hover:text-black">Calculate Calories</button>
            </form>
            {calories.result && (
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="mt-8 p-6 bg-neon-purple/10 rounded-xl border border-neon-purple/30 text-center">
                <div className="text-4xl font-black text-neon-purple">{calories.result}</div>
                <div className="text-xs uppercase tracking-widest mt-2">KCAL / DAY</div>
                <a href="https://wa.me/919270068202" className="mt-4 flex items-center justify-center gap-2 text-xs text-neon-purple font-bold">
                  GET NUTRITION PLAN <Target size={14} />
                </a>
              </motion.div>
            )}
          </motion.div>

          {/* Water Tracker */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} className="glass-card">
            <div className="flex items-center gap-3 mb-6">
              <Droplet className="text-neon-blue" />
              <h3 className="text-xl font-bold italic">WATER INTAKE</h3>
            </div>
            <form onSubmit={calcWater} className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-widest text-white/40 mb-2 block">Weight (kg)</label>
                <input 
                  type="number" 
                  value={water.weight}
                  onChange={(e) => setWater({...water, weight: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-neon-blue outline-none transition-all"
                  placeholder="e.g. 70"
                />
              </div>
              <button className="btn-primary w-full py-3 text-sm">Calculate Water</button>
            </form>
            {water.result && (
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="mt-8 p-6 bg-neon-blue/10 rounded-xl border border-neon-blue/30 text-center">
                <div className="text-4xl font-black text-neon-blue">{water.result}L</div>
                <div className="text-xs uppercase tracking-widest mt-2">Daily Goal</div>
                <div className="mt-4 text-[10px] text-white/40 uppercase tracking-tighter italic">Stay Hydrated, Stay Elite</div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Calculators;
