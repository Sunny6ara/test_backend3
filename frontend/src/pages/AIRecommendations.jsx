import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BrainCircuit, Search, Loader2, Sparkles, AlertTriangle } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../utils/api';
import ReactMarkdown from 'react-markdown';

const AIRecommendations = () => {
  const location = useLocation();
  const [employees, setEmployees] = useState([]);
  const [selectedEmpId, setSelectedEmpId] = useState(location.state?.selectedEmployee || '');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingEmployees, setFetchingEmployees] = useState(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const { data } = await api.get('/employees');
        setEmployees(data);
      } catch (error) {
        toast.error('Failed to load employee directory');
      } finally {
        setFetchingEmployees(false);
      }
    };
    fetchEmployees();
  }, []);

  const handleGenerate = async () => {
    if (!selectedEmpId) {
      toast.error('Please select an operative first');
      return;
    }

    setLoading(true);
    setRecommendation('');
    
    try {
      const { data } = await api.post('/ai/recommend', { id: selectedEmpId });
      setRecommendation(data.recommendation);
      toast.success('AI Analysis Complete');
    } catch (error) {
      toast.error(error.response?.data?.message || 'AI Generation failed. Check API configuration.');
    } finally {
      setLoading(false);
    }
  };

  const selectedEmployee = employees.find(e => e._id === selectedEmpId);

  return (
    <div className="space-y-6 animate-fade-in h-full flex flex-col">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center">
          <BrainCircuit className="mr-3 text-primary" size={32} />
          Nexus AI Insights
        </h1>
        <p className="text-textMuted mt-1">Generate deep analytics and performance recommendations utilizing quantum-assisted AI models.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6">
            <h2 className="text-xl font-bold text-white mb-4">Select Operative</h2>
            
            {fetchingEmployees ? (
              <div className="flex justify-center p-4"><Loader2 className="animate-spin text-primary" /></div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <select 
                    className="glass-input appearance-none w-full cursor-pointer bg-background"
                    value={selectedEmpId}
                    onChange={(e) => setSelectedEmpId(e.target.value)}
                  >
                    <option value="" disabled>-- Choose Operative --</option>
                    {employees.map(emp => (
                      <option key={emp._id} value={emp._id}>{emp.name} ({emp.department})</option>
                    ))}
                  </select>
                </div>

                {selectedEmployee && (
                  <div className="p-4 bg-background/50 border border-border rounded-xl space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-textMuted">Designation</span>
                      <span className="font-bold text-white">{selectedEmployee.name}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-textMuted">Sector</span>
                      <span className="text-primary font-medium">{selectedEmployee.department}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-textMuted">Efficacy</span>
                      <span className={`font-bold ${selectedEmployee.performanceScore > 80 ? 'text-emerald-400' : selectedEmployee.performanceScore > 50 ? 'text-amber-400' : 'text-red-400'}`}>
                        {selectedEmployee.performanceScore}%
                      </span>
                    </div>
                  </div>
                )}

                <button 
                  onClick={handleGenerate}
                  disabled={loading || !selectedEmpId}
                  className="glass-button-primary w-full flex items-center justify-center mt-4"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={20} />
                      Synthesizing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2" size={20} />
                      Generate Insights
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
          
          <div className="glass-panel p-6 bg-gradient-to-br from-panel to-primary/10 border-primary/20">
            <h3 className="flex items-center text-white font-bold mb-2">
              <AlertTriangle className="text-amber-400 mr-2" size={18} />
              AI System Warning
            </h3>
            <p className="text-sm text-textMuted leading-relaxed">
              Insights generated are probabilistic. Human oversight is recommended for critical promotional or termination decisions.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 glass-panel p-0 overflow-hidden flex flex-col min-h-[500px]">
          <div className="p-4 border-b border-border bg-background/30 flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center">
              Terminal Output
            </h2>
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto bg-[#0a0a0f] font-mono text-sm">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full text-primary space-y-4">
                <BrainCircuit className="animate-pulse" size={48} />
                <p className="animate-pulse">Connecting to Neural Net...</p>
              </div>
            ) : recommendation ? (
              <div className="prose prose-invert prose-p:text-gray-300 prose-headings:text-white max-w-none text-base">
                <ReactMarkdown>{recommendation}</ReactMarkdown>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-textMuted opacity-50 space-y-2">
                <Search size={48} />
                <p>Awaiting input parameters...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendations;
