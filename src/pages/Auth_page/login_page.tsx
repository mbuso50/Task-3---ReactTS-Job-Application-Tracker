import { useNavigate, useLocation } from 'react-router-dom';
import { LoginForm } from '../../components/auth/login_section/login_section';
import type { LoginFormProps } from '../../validation/validation';

export const LoginPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const loginFormProps: LoginFormProps = {
        onLoginSuccess: () => navigate('/dashboard'),
        onNavigateToRegister: () => navigate('/register'),
        onNavigateToForgotPassword: () => navigate('/forgot-password'),
        resetEmailSent: location.state?.resetEmailSent,
        registrationSuccess: location.state?.registrationSuccess
    };

    return (
        <div className="auth-page-container">
            <LoginForm {...loginFormProps} />
        </div>
    );
};

export default LoginPage;