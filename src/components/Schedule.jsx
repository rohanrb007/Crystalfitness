import React from 'react';
import { motion } from 'framer-motion';
import { Clock, User } from 'lucide-react';

const schedule = [
  { time: '06:00 AM - 08:00 AM', morning: 'Power Yoga', evening: 'Bodybuilding', trainer: 'Vikram Singh' },
  { time: '08:00 AM - 10:00 AM', morning: 'HIIT Cardio', evening: 'CrossFit', trainer: 'Neha Sharma' },
  { time: '05:00 PM - 07:00 PM', morning: 'Functional Fit', evening: 'Zumba Dance', trainer: 'Rahul Mehta' },
  { time: '07:00 PM - 09:00 PM', morning: 'MMA Prep', evening: 'Fat Loss Int.', trainer: 'Aditya R.' },
];

const Schedule = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black italic">
            CLASS <span className="text-neon-purple">SCHEDULE</span>
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-4">
            <thead>
              <tr className="text-white/40 uppercase text-xs tracking-[0.2em]">
                <th className="px-8 py-4">Time Slot</th>
                <th className="px-8 py-4">Morning Session</th>
                <th className="px-8 py-4">Evening Session</th>
                <th className="px-8 py-4">Head Trainer</th>
                <th className="px-8 py-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((row, i) => (
                <motion.tr 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass group hover:bg-white/10 transition-colors"
                >
                  <td className="px-8 py-6 rounded-l-2xl font-bold flex items-center gap-3">
                    <Clock size={16} className="text-neon-blue" />
                    {row.time}
                  </td>
                  <td className="px-8 py-6 italic font-bold text-lg">{row.morning}</td>
                  <td className="px-8 py-6 italic font-bold text-lg text-neon-purple">{row.evening}</td>
                  <td className="px-8 py-6 text-white/60">
                    <div className="flex items-center gap-2">
                      <User size={14} />
                      {row.trainer}
                    </div>
                  </td>
                  <td className="px-8 py-6 rounded-r-2xl">
                    <a href="https://wa.me/919270068202" className="text-xs font-black uppercase tracking-widest text-neon-blue hover:underline">
                      Book Trial
                    </a>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
