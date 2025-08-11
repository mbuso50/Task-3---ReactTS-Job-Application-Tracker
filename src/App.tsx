import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Auth_page/login_page';
import HomePage from './pages/homep_page/home_page';
import RegistrationPage from './pages/Auth_page/Registration';
import ForgotPasswordPage from './pages/Auth_page/ForgotPassword';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/login" element={<Login />} />


        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;