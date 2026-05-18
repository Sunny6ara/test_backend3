import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, Plus, X, Loader2, ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../utils/api';

const EmployeeRegistration = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEditing);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'Engineering',
    performanceScore: 50,
    experience: 0,
    skills: []
  });
  
  const [skillInput, setSkillInput] = useState('');

  useEffect(() => {
    if (isEditing) {
      const fetchEmployee = async () => {
        try {
          const { data } = await api.get(`/employees/${id}`);
          setFormData(data);
        } catch (error) {
          toast.error('Failed to fetch employee details');
          navigate('/employees');
        } finally {
          setInitialLoading(false);
        }
      };
      fetchEmployee();
    }
  }, [id, navigate, isEditing]);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillInput.trim()]
      });
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.skills.length === 0) {
      toast.error('Please add at least one skill');
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await api.put(`/employees/${id}`, formData);
        toast.success('Operative profile updated');
      } else {
        await api.post('/employees', formData);
        toast.success('New operative registered');
      }
      navigate('/employees');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return <div className="flex items-center justify-center h-64"><Loader2 className="animate-spin text-primary" size={40} /></div>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={() => navigate('/employees')} className="p-2 glass-panel hover:bg-border/50 text-textMuted hover:text-white transition-colors rounded-xl">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{isEditing ? 'Update Profile' : 'Register Operative'}</h1>
          <p className="text-textMuted mt-1">{isEditing ? 'Modify existing parameters' : 'Initialize a new personnel node in the system'}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass-panel p-8 space-y-8 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          <div className="space-y-2">
            <label className="text-sm font-medium text-textMuted">Designation (Name)</label>
            <input 
              type="text" 
              className="glass-input" 
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-textMuted">Comlink (Email)</label>
            <input 
              type="email" 
              className="glass-input" 
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-textMuted">Sector (Department)</label>
            <select 
              className="glass-input appearance-none"
              required
              value={formData.department}
              onChange={(e) => setFormData({...formData, department: e.target.value})}
            >
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="Product">Product</option>
              <option value="Marketing">Marketing</option>
              <option value="HR">Human Resources</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-textMuted">Experience (Years)</label>
            <input 
              type="number" 
              className="glass-input" 
              min="0"
              required
              value={formData.experience}
              onChange={(e) => setFormData({...formData, experience: Number(e.target.value)})}
            />
          </div>
        </div>

        <div className="space-y-2 relative z-10 pt-4 border-t border-border/50">
          <label className="text-sm font-medium text-textMuted flex justify-between">
            <span>Efficacy Rating (0-100)</span>
            <span className="font-bold text-primary">{formData.performanceScore}</span>
          </label>
          <input 
            type="range" 
            className="w-full h-2 bg-background rounded-lg appearance-none cursor-pointer accent-primary" 
            min="0" max="100"
            value={formData.performanceScore}
            onChange={(e) => setFormData({...formData, performanceScore: Number(e.target.value)})}
          />
        </div>

        <div className="space-y-4 relative z-10 pt-4 border-t border-border/50">
          <label className="text-sm font-medium text-textMuted">Core Competencies (Skills)</label>
          <div className="flex gap-2">
            <input 
              type="text" 
              className="glass-input flex-1" 
              placeholder="e.g. React, Node.js, Leadership"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddSkill(e)}
            />
            <button 
              type="button"
              onClick={handleAddSkill}
              className="glass-button-secondary px-4 flex items-center justify-center"
            >
              <Plus size={20} />
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-4 min-h-[40px] p-4 bg-background/30 rounded-xl border border-border/30">
            {formData.skills.length === 0 && (
              <span className="text-sm text-textMuted/50 italic">No skills registered yet</span>
            )}
            {formData.skills.map((skill, idx) => (
              <div key={idx} className="flex items-center space-x-1 px-3 py-1.5 bg-primary/10 border border-primary/30 rounded-lg text-sm text-primary">
                <span>{skill}</span>
                <button type="button" onClick={() => handleRemoveSkill(skill)} className="hover:text-red-400 transition-colors ml-1">
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-6 relative z-10">
          <button 
            type="submit" 
            disabled={loading}
            className="glass-button-primary flex items-center space-x-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
            <span>{isEditing ? 'Synchronize Data' : 'Initialize Operative'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeRegistration;
