import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserProvider } from './auth-services/UserContext';
import { ProtectedRoute } from './auth-services/ProtectedRoute';
import LoginPage from './pages/Auth_page/login_page';
import RegistrationPage from './pages/Auth_page/Registration';
import HomePage from './pages/home_page/home_page';
import JobApplicationPage from './pages/Job_page/job_page';
import JobMarketPage from './pages/Job_page/JobMarketPage';
import NotFoundPage from './pages/404_page/404_page';
import DashboardLayout from './pages/dashbord/dashbord_page';
import ApplicationsDashboard from './pages/dashbord/ApplicationsDashboard';
import ProfilePage from './pages/dashbord/ProfilePage';
import PostJobPage from './pages/Job_page/PostJobPage';
import ResourcesPage from './pages/ResourcesPage/ResourcesPage';
import LandingPage from './pages/landing_page/landing_page';

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <Routes>

          <Route path="/landing" element={<LandingPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/error" element={<NotFoundPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/post-job" element={<PostJobPage />} />
          <Route path="profile" element={<ProfilePage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/jobs" element={<JobMarketPage />} />
            <Route path="/jobs/:id" element={<JobApplicationPage />} />
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<ApplicationsDashboard />} />

            </Route>
          </Route>


          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;