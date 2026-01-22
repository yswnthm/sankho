import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';

// Mock data representing growth in consistency/output
const DATA = [
  { month: 'Jan', hours: 40, videos: 1 },
  { month: 'Feb', hours: 55, videos: 2 },
  { month: 'Mar', hours: 80, videos: 2 },
  { month: 'Apr', hours: 120, videos: 3 },
  { month: 'May', hours: 160, videos: 4 },
  { month: 'Jun', hours: 150, videos: 4 },
  { month: 'Jul', hours: 190, videos: 5 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-stone-900 border border-stone-700 p-3 rounded shadow-xl">
        <p className="text-stone-300 font-medium mb-1">{label}</p>
        <p className="text-emerald-400 text-sm">Deep Work: {payload[0].value}h</p>
      </div>
    );
  }
  return null;
};

const Analytics: React.FC = () => {
  return (
    <section id="analytics" className="py-24 bg-stone-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-serif font-bold text-white mb-6">The Consistency Compounding</h2>
            <p className="text-stone-300 mb-6 leading-relaxed">
              Success isn't an overnight phenomenon; it's the result of rigorous tracking and incremental improvement. 
              By logging focus hours and creative output, I've optimized my workflow to balance academic pressure with creative entrepreneurial endeavors.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="p-4 bg-stone-900 rounded-lg border-l-2 border-emerald-500 cursor-default"
              >
                <span className="block text-2xl font-bold text-white">14+</span>
                <span className="text-stone-400 text-sm">Peak Daily Study Hours</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="p-4 bg-stone-900 rounded-lg border-l-2 border-brand-500 cursor-default"
              >
                <span className="block text-2xl font-bold text-white">100k+</span>
                <span className="text-stone-400 text-sm">Community Strong</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            className="h-80 w-full bg-stone-900/30 rounded-2xl border border-stone-800 p-6"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-sm font-medium text-stone-400 mb-4 uppercase tracking-wider">Deep Work Hours (Monthly)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DATA}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#292524" vertical={false} />
                <XAxis dataKey="month" stroke="#57534e" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#57534e" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="hours" 
                  stroke="#10b981" 
                  fillOpacity={1} 
                  fill="url(#colorHours)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Analytics;
