import { useAuth } from '../../auth-services/UserContext';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../../components/auth/login_section/login_section';

const LoginPage = () => {
    const { login, loading: authLoading, error: authError } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (email: string, password: string) => {
        try {
            const success = await login(email, password);
            if (!success) {

                console.log('Login failed');
            }
        } catch (error) {
            console.error('Login error:', error);
        }
    };

    return (
        <div className="page-container">
            <LoginForm
                onLogin={handleLogin}
                onNavigateToRegister={() => navigate('/register')}
                onNavigateToForgotPassword={() => navigate('/forgot-password')}
                isLoading={authLoading}
                error={authError}
            />
        </div>
    );
};

export default LoginPage;