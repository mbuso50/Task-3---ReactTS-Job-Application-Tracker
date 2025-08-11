import { useNavigate } from 'react-router-dom';
import { Registration } from '../../components/auth/registration/registration';
import type { RegistrationFormProps } from '../../validation/validation';

export const RegistrationPage = () => {
    const navigate = useNavigate();

    const registrationFormProps: RegistrationFormProps = {
        onRegistrationSuccess: () => navigate('/login', { state: { registrationSuccess: true } }),
        onNavigateToLogin: () => navigate('/login')
    };

    return (
        <div className="auth-page-container">
            <Registration {...registrationFormProps} />
        </div>
    );
};

export default RegistrationPage;