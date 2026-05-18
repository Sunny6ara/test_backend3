import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuit, Mail, Lock, User, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../utils/api';

const Signup = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/signup', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data));
      toast.success('Registration successful!');
      window.location.href = '/'; 
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm"></div>
      
      <div className="glass-panel w-full max-w-md p-8 relative z-10 animate-fade-in">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-neon mb-4">
            <BrainCircuit className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Initialize Node</h2>
          <p className="text-textMuted">Create your HR admin account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-textMuted">Admin Alias</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-textMuted" size={20} />
              <input 
                type="text" 
                className="glass-input pl-11" 
                placeholder="Admin Name"
                required
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-textMuted">Secure Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-textMuted" size={20} />
              <input 
                type="email" 
                className="glass-input pl-11" 
                placeholder="admin@nexus.ai"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-textMuted">Encryption Key</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-textMuted" size={20} />
              <input 
                type="password" 
                className="glass-input pl-11" 
                placeholder="••••••••"
                required
                minLength={6}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="glass-button-primary w-full flex items-center justify-center mt-6"
          >
            {loading ? <Loader2 className="animate-spin" size={24} /> : 'Deploy Node'}
          </button>
        </form>

        <p className="mt-6 text-center text-textMuted">
          System already initialized? <Link to="/login" className="text-primary hover:text-accent transition-colors font-medium">Authenticate</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
