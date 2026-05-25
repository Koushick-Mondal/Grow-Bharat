import { motion } from 'framer-motion';
import { Target, TrendingUp, Award, Activity } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';

const weeklyActivity = [
  { name: 'Mon', hours: 2, problems: 3 },
  { name: 'Tue', hours: 3.5, problems: 5 },
  { name: 'Wed', hours: 1, problems: 1 },
  { name: 'Thu', hours: 4, problems: 8 },
  { name: 'Fri', hours: 2.5, problems: 4 },
  { name: 'Sat', hours: 6, problems: 12 },
  { name: 'Sun', hours: 5, problems: 10 },
];

const skillRadar = [
  { subject: 'React', A: 90, fullMark: 100 },
  { subject: 'Node.js', A: 70, fullMark: 100 },
  { subject: 'System Design', A: 40, fullMark: 100 },
  { subject: 'DSA', A: 85, fullMark: 100 },
  { subject: 'Databases', A: 65, fullMark: 100 },
  { subject: 'DevOps', A: 30, fullMark: 100 },
];

const placementReadiness = [
  { month: 'Jan', score: 40 },
  { month: 'Feb', score: 45 },
  { month: 'Mar', score: 55 },
  { month: 'Apr', score: 70 },
  { month: 'May', score: 82 },
];

const Analytics = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Your <span className="text-gradient">Growth Analytics</span></h1>
        <p className="text-xl text-gray-400">Track your progress, identify weak points, and get ready for top placements.</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Learning Hours', value: '142h', icon: Activity, color: 'text-primary', bg: 'bg-primary/10 border-primary/30' },
          { label: 'Problems Solved', value: '345', icon: Target, color: 'text-secondary', bg: 'bg-secondary/10 border-secondary/30' },
          { label: 'Current Streak', value: '12 Days', icon: TrendingUp, color: 'text-orange-500', bg: 'bg-orange-500/10 border-orange-500/30' },
          { label: 'Global Rank', value: 'Top 5%', icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/30' },
        ].map((stat, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className={`glass-card p-6 rounded-2xl border ${stat.bg} flex items-center gap-4`}
          >
            <div className={`p-3 rounded-xl bg-background-dark shadow-inner`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-bold">{stat.label}</p>
              <h3 className="text-2xl font-black text-white">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Activity */}
        <div className="glass-card p-6 rounded-3xl border border-white/5">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">Weekly Activity</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="name" stroke="#666" tickLine={false} axisLine={false} />
                <YAxis stroke="#666" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a1f', border: '1px solid rgba(0,240,255,0.3)', borderRadius: '12px' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar dataKey="hours" name="Learning Hours" fill="#00f0ff" radius={[4, 4, 0, 0]} />
                <Bar dataKey="problems" name="Problems Solved" fill="#7000ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Radar */}
        <div className="glass-card p-6 rounded-3xl border border-white/5 flex flex-col items-center">
          <h3 className="text-xl font-bold mb-2 w-full text-left">Skill Distribution</h3>
          <p className="text-sm text-gray-400 w-full text-left mb-4">Focus on System Design and DevOps to balance your profile.</p>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillRadar}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#aaa', fontSize: 12 }} />
                <Radar name="Student" dataKey="A" stroke="#00f0ff" fill="#00f0ff" fillOpacity={0.3} />
                <Tooltip contentStyle={{ backgroundColor: '#0a0a1f', border: '1px solid rgba(0,240,255,0.3)', borderRadius: '12px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Placement Readiness */}
        <div className="glass-card p-6 rounded-3xl border border-white/5 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold">Placement Readiness Score</h3>
              <p className="text-sm text-gray-400">Your probability of clearing top tech interviews.</p>
            </div>
            <div className="px-4 py-2 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl font-bold">
              Current: 82%
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={placementReadiness}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="month" stroke="#666" tickLine={false} axisLine={false} />
                <YAxis stroke="#666" tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a1f', border: '1px solid #7000ff', borderRadius: '12px' }}
                />
                <Line type="monotone" dataKey="score" stroke="#7000ff" strokeWidth={4} dot={{ r: 6, fill: '#0a0a1f', stroke: '#7000ff', strokeWidth: 2 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
