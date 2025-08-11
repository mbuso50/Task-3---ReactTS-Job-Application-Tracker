import React, { useState } from 'react';
import { FaEnvelope, FaArrowLeft, FaCheck } from 'react-icons/fa';
import { validateForgotPassword, clearFieldError } from '../../../validation/validation';
import type { FormErrors } from '../../../validation/validation';
import './ForgotPassword.css';

interface ForgotPasswordFormProps {
    onSuccess?: () => void;
    onBackToLogin?: () => void;
}

export function ForgotPasswordForm({ onSuccess, onBackToLogin }: ForgotPasswordFormProps) {
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const formErrors = validateForgotPassword(email);
        setErrors(formErrors);

        if (Object.keys(formErrors).length > 0) return;

        setIsSubmitting(true);

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            setIsSubmitted(true);
            onSuccess?.();
        } catch (error) {
            setErrors({ email: 'Failed to send reset link. Please try again.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        if (errors.email) {
            setErrors(prev => clearFieldError(prev, 'email'));
        }
    };

    if (isSubmitted) {
        return (
            <div className="forgot-container">
                <div className="forgot-background"></div>
                <div className="forgot-form">
                    <div className="forgot-success">
                        <div className="success-icon">
                            <FaCheck />
                        </div>
                        <h2>Password Reset Email Sent</h2>
                        <p>
                            We've sent instructions to reset your password to <strong>{email}</strong>.
                            Please check your email and follow the link provided.
                        </p>
                        <button
                            className="back-to-login"
                            onClick={onBackToLogin}
                        >
                            <FaArrowLeft /> Back to Login
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="forgot-container">
            <div className="forgot-background"></div>
            <form className="forgot-form" onSubmit={handleSubmit}>
                <div className="form-header">
                    <h1>Forgot Password?</h1>
                    <p>Enter your email address to receive a reset link</p>
                </div>

                <div className="form-group">
                    <label htmlFor="email" className="forgot-label">Email Address</label>
                    <div className="input-with-icon">
                        <FaEnvelope className="input-icon" />
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="your@email.com"
                            value={email}
                            onChange={handleEmailChange}
                            className={`forgot-input ${errors.email ? 'input-error' : ''}`}
                        />
                    </div>
                    {errors.email && (
                        <span className="forgot-error-message" role="alert">
                            {errors.email}
                        </span>
                    )}
                </div>

                <button
                    type="submit"
                    className="forgot-button"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Sending...' : 'Send Reset Link'}
                </button>

                <button
                    type="button"
                    className="back-to-login"
                    onClick={onBackToLogin}
                >
                    <FaArrowLeft /> Back to Login
                </button>
            </form>
        </div>
    );
}
export default ForgotPasswordForm;