import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ResumeBuilder from './pages/ResumeBuilder';
import Internships from './pages/Internships';
import Applications from './pages/Applications';
import SkillGap from './pages/SkillGap';
import Profile from './pages/Profile';
import Companies from './pages/Companies';
import CompanyDashboard from './pages/company/CompanyDashboard';
import CompanyCandidates from './pages/company/CompanyCandidates';
import CompanySkills from './pages/company/CompanySkills';
import CompanyInterviews from './pages/company/CompanyInterviews';
import CompanyJobs from './pages/company/CompanyJobs';
import CompanyFeedback from './pages/company/CompanyFeedback';
import NotFound from './pages/NotFound';
import AuthCallback from './pages/AuthCallback';
import AuthError from './pages/AuthError';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/resume" element={<ResumeBuilder />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/skills" element={<SkillGap />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/company/dashboard" element={<CompanyDashboard />} />
          <Route path="/company/candidates" element={<CompanyCandidates />} />
          <Route path="/company/skills" element={<CompanySkills />} />
          <Route path="/company/interviews" element={<CompanyInterviews />} />
          <Route path="/company/jobs" element={<CompanyJobs />} />
          <Route path="/company/feedback" element={<CompanyFeedback />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/auth/error" element={<AuthError />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;