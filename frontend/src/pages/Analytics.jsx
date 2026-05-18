import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Loader2 } from 'lucide-react';
import api from '../utils/api';

const Analytics = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await api.get('/employees');
        setEmployees(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin text-primary" size={40} /></div>;
  }

  // Prepare data for Department Chart
  const deptDataRaw = employees.reduce((acc, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
  }, {});
  const deptData = Object.keys(deptDataRaw).map(key => ({ name: key, count: deptDataRaw[key] }));
  const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#3b82f6', '#10b981'];

  // Prepare data for Performance Chart
  const perfDataRaw = employees.reduce((acc, emp) => {
    if (!acc[emp.department]) {
      acc[emp.department] = { name: emp.department, totalScore: 0, count: 0 };
    }
    acc[emp.department].totalScore += emp.performanceScore;
    acc[emp.department].count += 1;
    return acc;
  }, {});
  const perfData = Object.values(perfDataRaw).map(d => ({
    name: d.name,
    avgScore: Math.round(d.totalScore / d.count)
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">System Analytics</h1>
        <p className="text-textMuted mt-1">Macro-level structural insights and performance metrics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6">
          <h2 className="text-xl font-bold text-white mb-6">Sector Distribution</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deptData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#13131f', borderColor: '#27273a', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend wrapperStyle={{ color: '#94a3b8' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-6">
          <h2 className="text-xl font-bold text-white mb-6">Average Efficacy by Sector</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={perfData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27273a" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#13131f', borderColor: '#27273a', color: '#fff' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar dataKey="avgScore" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2 glass-panel p-6">
          <h2 className="text-xl font-bold text-white mb-6">Experience vs Performance Correlation</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[...employees].sort((a,b) => a.experience - b.experience)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27273a" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={false} />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#13131f', borderColor: '#27273a', color: '#fff' }}
                />
                <Legend />
                <Line type="monotone" dataKey="performanceScore" stroke="#a855f7" strokeWidth={3} dot={{ r: 4, fill: '#a855f7' }} name="Efficacy Rating" />
                <Line type="monotone" dataKey="experience" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} name="Experience (Years)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
