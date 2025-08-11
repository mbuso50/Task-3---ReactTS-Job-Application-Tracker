import { useNavigate } from 'react-router-dom';
import { ForgotPasswordForm } from '../../components/auth/ForgotPassword/ForgotPassword';
import type { ForgotPasswordFormProps } from '../../validation/validation';

export const ForgotPasswordPage = () => {
    const navigate = useNavigate();

    const forgotPasswordFormProps: ForgotPasswordFormProps = {
        onBackToLogin: () => navigate('/login'),
        onSuccess: () => navigate('/login', { state: { resetEmailSent: true } })
    };

    return (
        <div className="auth-page-container">
            <ForgotPasswordForm {...forgotPasswordFormProps} />
        </div>
    );
};

export default ForgotPasswordPage;