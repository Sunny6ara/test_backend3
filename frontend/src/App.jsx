import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import EmployeeRegistration from './pages/EmployeeRegistration';
import AIRecommendations from './pages/AIRecommendations';
import Analytics from './pages/Analytics';

function App() {
  const token = localStorage.getItem('token');

  return (
    <div className="flex min-h-screen bg-background">
      <ToastContainer theme="dark" position="bottom-right" />
      
      {/* If logged in, show sidebar */}
      {token && <Sidebar />}
      
      <main className={`flex-1 flex flex-col min-h-screen overflow-x-hidden ${token ? 'ml-0 md:ml-64' : ''}`}>
        <div className="p-6 md:p-8 flex-1 max-w-7xl w-full mx-auto">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/employees" element={<ProtectedRoute><EmployeeList /></ProtectedRoute>} />
            <Route path="/add-employee" element={<ProtectedRoute><EmployeeRegistration /></ProtectedRoute>} />
            <Route path="/edit-employee/:id" element={<ProtectedRoute><EmployeeRegistration /></ProtectedRoute>} />
            <Route path="/ai-recommendations" element={<ProtectedRoute><AIRecommendations /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
