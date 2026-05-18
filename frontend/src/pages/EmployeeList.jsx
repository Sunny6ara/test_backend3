import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Edit, Trash2, BrainCircuit, UserPlus, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../utils/api';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [sort, setSort] = useState('latest');

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/employees?search=${search}&department=${department}&sort=${sort}`);
      setEmployees(data);
    } catch (error) {
      toast.error('Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [department, sort]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEmployees();
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to terminate this operative?')) {
      try {
        await api.delete(`/employees/${id}`);
        toast.success('Operative terminated');
        fetchEmployees();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Operative Database</h1>
          <p className="text-textMuted mt-1">Manage and track all registered personnel.</p>
        </div>
        <Link to="/add-employee" className="glass-button-primary flex items-center space-x-2">
          <UserPlus size={18} />
          <span>Add Operative</span>
        </Link>
      </div>

      <div className="glass-panel p-4 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" size={20} />
          <input 
            type="text" 
            placeholder="Search designations..." 
            className="glass-input pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="flex gap-4">
          <div className="relative min-w-[150px]">
            <select 
              className="glass-input appearance-none cursor-pointer"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="All">All Sectors</option>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="Product">Product</option>
              <option value="Marketing">Marketing</option>
              <option value="HR">Human Resources</option>
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none" size={16} />
          </div>

          <div className="relative min-w-[150px]">
            <select 
              className="glass-input appearance-none cursor-pointer"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="latest">Latest First</option>
              <option value="score_desc">Highest Efficacy</option>
              <option value="score_asc">Lowest Efficacy</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="animate-spin text-primary" size={40} />
        </div>
      ) : employees.length === 0 ? (
        <div className="glass-panel p-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-border flex items-center justify-center mb-4">
            <Search className="text-textMuted" size={32} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No Records Found</h3>
          <p className="text-textMuted max-w-md">No operatives match your current search parameters. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((emp) => (
            <div key={emp._id} className="glass-panel p-6 flex flex-col relative group transition-all duration-300 hover:shadow-neon hover:-translate-y-1">
              <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Link to={`/edit-employee/${emp._id}`} className="p-2 bg-background/80 rounded-lg hover:text-primary transition-colors">
                  <Edit size={16} />
                </Link>
                <button onClick={() => handleDelete(emp._id)} className="p-2 bg-background/80 rounded-lg hover:text-red-400 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-panel to-background border border-border flex items-center justify-center text-xl font-bold text-white shadow-inner">
                    {emp.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{emp.name}</h3>
                    <span className="text-xs text-primary font-medium px-2 py-1 bg-primary/10 rounded-md border border-primary/20">{emp.department}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4 mb-6 flex-1">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-textMuted">Efficacy Rating</span>
                    <span className="font-bold text-white">{emp.performanceScore}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-background overflow-hidden">
                    <div 
                      className={`h-full ${emp.performanceScore > 80 ? 'bg-emerald-500' : emp.performanceScore > 50 ? 'bg-amber-500' : 'bg-red-500'}`} 
                      style={{ width: `${emp.performanceScore}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <span className="text-xs text-textMuted block mb-2">Core Competencies</span>
                  <div className="flex flex-wrap gap-2">
                    {emp.skills.slice(0, 3).map((skill, idx) => (
                      <span key={idx} className="px-2 py-1 text-[10px] uppercase tracking-wider bg-background text-textMuted rounded border border-border">
                        {skill}
                      </span>
                    ))}
                    {emp.skills.length > 3 && (
                      <span className="px-2 py-1 text-[10px] uppercase tracking-wider bg-background text-textMuted rounded border border-border">
                        +{emp.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <span className="text-sm text-textMuted">{emp.experience} Yrs Exp</span>
                <Link to="/ai-recommendations" state={{ selectedEmployee: emp._id }} className="text-primary hover:text-secondary flex items-center text-sm font-medium transition-colors">
                  <BrainCircuit size={16} className="mr-1" /> AI Analyze
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
