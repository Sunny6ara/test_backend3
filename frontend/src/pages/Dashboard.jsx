import { useState, useEffect } from 'react';
import { Users, TrendingUp, BrainCircuit, Activity, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, avgScore: 0, topPerformer: null });
  const [recentEmployees, setRecentEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data } = await api.get('/employees');
        if (data.length > 0) {
          const total = data.length;
          const avgScore = (data.reduce((acc, emp) => acc + emp.performanceScore, 0) / total).toFixed(1);
          const topPerformer = data.reduce((prev, current) => (prev.performanceScore > current.performanceScore) ? prev : current);
          setStats({ total, avgScore, topPerformer });
          
          setRecentEmployees(data.slice(0, 5)); // First 5 employees sorted by createdAt descending
        }
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const StatCard = ({ icon, label, value, colorClass }) => (
    <div className="glass-panel p-6 flex items-center space-x-4">
      <div className={`p-4 rounded-xl bg-background border border-border shadow-inner ${colorClass}`}>
        {icon}
      </div>
      <div>
        <p className="text-textMuted text-sm font-medium">{label}</p>
        <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
      </div>
    </div>
  );

  if (loading) {
    return <div className="flex items-center justify-center h-[80vh]"><div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">System Status Overview</h1>
          <p className="text-textMuted mt-1">Real-time metrics from the Nexus Engine.</p>
        </div>
        <Link to="/add-employee" className="glass-button-primary flex items-center space-x-2">
          <span>Register New Unit</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<Users size={28} />} 
          label="Total Operatives" 
          value={stats.total} 
          colorClass="text-blue-400"
        />
        <StatCard 
          icon={<Activity size={28} />} 
          label="Average Efficacy" 
          value={`${stats.avgScore}%`} 
          colorClass="text-emerald-400"
        />
        <StatCard 
          icon={<TrendingUp size={28} />} 
          label="Top Rating" 
          value={`${stats.topPerformer ? stats.topPerformer.performanceScore : 0}%`} 
          colorClass="text-primary"
        />
        <StatCard 
          icon={<BrainCircuit size={28} />} 
          label="AI Model Status" 
          value="Online" 
          colorClass="text-accent"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-panel p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white">Recent Registrations</h2>
            <Link to="/employees" className="text-sm text-primary hover:text-white flex items-center transition-colors">
              View Database <ChevronRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/50 text-textMuted text-sm">
                  <th className="pb-3 font-medium">Operative Designation</th>
                  <th className="pb-3 font-medium">Department</th>
                  <th className="pb-3 font-medium">Efficacy Rating</th>
                  <th className="pb-3 font-medium">Experience</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {recentEmployees.map((emp) => (
                  <tr key={emp._id} className="border-b border-border/20 hover:bg-white/5 transition-colors">
                    <td className="py-4 font-medium text-white">{emp.name}</td>
                    <td className="py-4 text-textMuted">{emp.department}</td>
                    <td className="py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 rounded-full bg-background overflow-hidden">
                          <div 
                            className={`h-full ${emp.performanceScore > 80 ? 'bg-emerald-500' : emp.performanceScore > 50 ? 'bg-amber-500' : 'bg-red-500'}`} 
                            style={{ width: `${emp.performanceScore}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-bold">{emp.performanceScore}%</span>
                      </div>
                    </td>
                    <td className="py-4 text-textMuted">{emp.experience} Yrs</td>
                  </tr>
                ))}
                {recentEmployees.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-8 text-center text-textMuted">No operatives found in the database.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-panel p-6">
          <h2 className="text-xl font-bold text-white mb-6">Top Performer</h2>
          {stats.topPerformer ? (
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary to-secondary p-1 mb-4 shadow-neon">
                <div className="w-full h-full rounded-full bg-panel flex items-center justify-center text-2xl font-bold text-white border-2 border-transparent">
                  {stats.topPerformer.name.charAt(0)}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{stats.topPerformer.name}</h3>
              <p className="text-primary font-medium mb-4">{stats.topPerformer.department}</p>
              
              <div className="w-full bg-background/50 rounded-xl p-4 border border-border/50">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-textMuted">Performance Score</span>
                  <span className="font-bold text-emerald-400">{stats.topPerformer.performanceScore}%</span>
                </div>
                <div className="flex flex-wrap gap-2 justify-center mt-3">
                  {stats.topPerformer.skills.slice(0, 3).map((skill, idx) => (
                    <span key={idx} className="px-2 py-1 text-xs bg-primary/20 text-primary rounded-md border border-primary/30">
                      {skill}
                    </span>
                  ))}
                  {stats.topPerformer.skills.length > 3 && (
                    <span className="px-2 py-1 text-xs bg-border/50 text-textMuted rounded-md border border-border">
                      +{stats.topPerformer.skills.length - 3} more
                    </span>
                  )}
                </div>
              </div>
              
              <Link to="/ai-recommendations" className="mt-6 glass-button-secondary w-full flex items-center justify-center space-x-2">
                <BrainCircuit size={18} />
                <span>Run AI Analysis</span>
              </Link>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-48 text-textMuted">
              <Users size={32} className="mb-2 opacity-50" />
              <p>Insufficient Data</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
