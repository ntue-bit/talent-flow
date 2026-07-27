import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Index from "./pages/Index";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import AuthLanding from "./pages/AuthLanding";
import JobDetail from "./pages/JobDetail";
import EmployerDashboard from "./pages/EmployerDashboard";
import EmployerJobs from "./pages/EmployerJobs";
import EmployerJobCreate from "./pages/employer/jobs/new";
import EmployerJobEdit from "./pages/employer/jobs/[id]";
import EmployerApplicationView from "./pages/EmployerApplicationView";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsersShow from "./pages/admin/users/index";
import AdminUserEdit from "./pages/admin/users/[id]";
import AdminJobsShow from "./pages/admin/jobs/index";
import AdminJobEdit from "./pages/admin/jobs/[id]";
import AdminApplicationsShow from "./pages/admin/applications/index";
import AdminApplicationEdit from "./pages/admin/applications/[id]";
import Unauthorized from "./pages/Unauthorized";

function App() {
  return (
    <Router>
      <Toaster position="top-right" richColors />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/job/:id" element={<JobDetail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/auth-landing" element={<AuthLanding />} />
        <Route path="/employer/dashboard" element={<EmployerDashboard />} />
        <Route path="/employer/jobs" element={<EmployerJobs />} />
        <Route path="/employer/jobs/new" element={<EmployerJobCreate />} />
        <Route path="/employer/jobs/:id" element={<EmployerJobEdit />} />
        <Route path="/employer/application/:id" element={<EmployerApplicationView />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsersShow />} />
        <Route path="/admin/users/:id" element={<AdminUserEdit />} />
        <Route path="/admin/jobs" element={<AdminJobsShow />} />
        <Route path="/admin/jobs/:id" element={<AdminJobEdit />} />
        <Route path="/admin/applications" element={<AdminApplicationsShow />} />
        <Route path="/admin/applications/:id" element={<AdminApplicationEdit />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
      </Routes>
    </Router>
  );
}

export default App;