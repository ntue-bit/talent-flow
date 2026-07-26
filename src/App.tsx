"import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import AuthLanding from './pages/AuthLanding';
import EmployerDashboard from './pages/EmployerDashboard';
import EmployerJobs from './pages/EmployerJobs';
import EmployerJobForm from './pages/employer/jobs/[id].tsx'; // This will be created next
import EmployerApplicationView from './pages/EmployerApplicationView';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Index />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/login' element={<Login />} />
        <Route path='/auth-landing' element={<AuthLanding />} />
        <Route path='/employer/dashboard' element={<EmployerDashboard />} />
        <Route path='/employer/jobs' element={<EmployerJobs />} />
        <Route path='/employer/jobs/[id]' element={<EmployerJobForm mode="edit" /> />} />
        <Route path='/employer/application/[id]' element={<EmployerApplicationView />} />
        {/* Other routes */}
      </Routes>
    </Router>
  );
}

export default App;