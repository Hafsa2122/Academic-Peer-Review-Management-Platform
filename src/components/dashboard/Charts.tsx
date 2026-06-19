import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';
import { Card } from '../ui/UIComponents';
import { chartData } from '../../data/mockData';

export const SubmissionsChart: React.FC = () => (
  <Card>
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="font-bold text-slate-900 text-lg">Submission Trends</h3>
        <p className="text-sm text-slate-500">Monthly overview</p>
      </div>
      <div className="flex gap-4 text-xs">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-indigo-500" /> Submissions</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-cyan-500" /> Decisions</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-green-500" /> Accepted</div>
      </div>
    </div>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="h-80"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="subGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="decGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
          <YAxis stroke="#94a3b8" fontSize={12} />
          <Tooltip
            contentStyle={{ borderRadius: 16, border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}
          />
          <Area type="monotone" dataKey="submissions" stroke="#4F46E5" fill="url(#subGrad)" strokeWidth={2} />
          <Area type="monotone" dataKey="decisions" stroke="#06B6D4" fill="url(#decGrad)" strokeWidth={2} />
          <Area type="monotone" dataKey="accepted" stroke="#22C55E" fill="url(#accGrad)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  </Card>
);

export const StatusDistributionChart: React.FC = () => {
  const data = [
    { name: 'Under Review', value: 89, color: '#4F46E5' },
    { name: 'Submitted', value: 47, color: '#06B6D4' },
    { name: 'Revision', value: 35, color: '#F59E0B' },
    { name: 'Accepted', value: 423, color: '#22C55E' },
    { name: 'Rejected', value: 312, color: '#EF4444' },
  ];
  return (
    <Card>
      <h3 className="font-bold text-slate-900 text-lg mb-6">Status Distribution</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export const ReviewerPerformanceChart: React.FC = () => {
  const data = [
    { name: 'Prof. Moore', reviews: 12, onTime: 11 },
    { name: 'Dr. Liu', reviews: 8, onTime: 6 },
    { name: 'Prof. Williams', reviews: 15, onTime: 15 },
    { name: 'Dr. Chen', reviews: 10, onTime: 9 },
    { name: 'Prof. Ross', reviews: 20, onTime: 19 },
  ];
  return (
    <Card>
      <h3 className="font-bold text-slate-900 text-lg mb-6">Top Reviewers</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis type="number" stroke="#94a3b8" fontSize={12} />
            <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} width={100} />
            <Tooltip contentStyle={{ borderRadius: 16, border: 'none' }} />
            <Bar dataKey="reviews" fill="#4F46E5" radius={[0, 8, 8, 0]} />
            <Bar dataKey="onTime" fill="#22C55E" radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
