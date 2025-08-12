import { useNavigate } from 'react-router-dom';
import { Registration } from '../../components/auth/registration/registration';
import { useAuth } from '../../auth-services/UserContext';
import type { RegistrationFormProps } from '../../validation/validation';

export const RegistrationPage = () => {
    const navigate = useNavigate();
    const { register, loading: authLoading, error: authError } = useAuth();

    const handleRegistration = async (userData: {
        fullName: string;
        email: string;
        password: string;
    }) => {
        try {
            const success = await register({
                email: userData.email,
                password: userData.password,

            });

            if (success) {
                navigate('/dashboard');
            }
        } catch (error) {
            console.error("Registration failed:", error);
        }
    };

    const registrationFormProps: RegistrationFormProps = {
        onRegistration: handleRegistration,
        loading: authLoading,
        error: authError,
        onNavigateToLogin: () => navigate('/login')
    };

    return (
        <div className="auth-page-container">
            <Registration {...registrationFormProps} />
        </div>
    );
};

export default RegistrationPage;