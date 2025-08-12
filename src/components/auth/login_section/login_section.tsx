import React, { useState } from "react";
import { FaLock, FaArrowRight, FaGoogle, FaLinkedin, FaGithub } from "react-icons/fa";
import { validateLogin, clearFieldError } from '../../../validation/validation';
import type { FormErrors } from '../../../validation/validation';
import "./login_section.css";

export interface LoginFormProps {
    onLogin: (email: string, password: string) => Promise<void>;
    onNavigateToRegister: () => void;
    onNavigateToForgotPassword: () => void;
    isLoading?: boolean;
    error?: string | null;
}

export const LoginForm = ({
    onLogin,
    onNavigateToRegister,
    onNavigateToForgotPassword,
    isLoading = false,
    error = null
}: LoginFormProps) => {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [errors, setErrors] = useState<FormErrors>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name]) {
            setErrors(prev => clearFieldError(prev, name));
        }
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        const validationErrors = validateLogin(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            await onLogin(formData.email, formData.password);
        }
    };

    return (
        <div className="login-container">
            <div className="login-background"></div>
            <form className="login-form" onSubmit={handleSubmit} noValidate>
                <div className="login-header">
                    <div className="login-logo">
                        <div className="logo-icon">J</div>
                        <span>JobConnect</span>
                    </div>
                    <h1 className="login-title">Welcome back</h1>
                    <p className="login-subtitle">Sign in to access your account</p>
                </div>

                {error && (
                    <div className="login-error-message" role="alert">
                        {error}
                    </div>
                )}

                <div className="form-group">
                    <label htmlFor="email" className="login-label">Email address</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className={`login-input ${errors.email ? 'input-error' : ''}`}
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="password" className="login-label">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        className={`login-input ${errors.password ? 'input-error' : ''}`}
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    {errors.password && <span className="error-message">{errors.password}</span>}
                </div>

                <button
                    type="submit"
                    className="login-button"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <div className="spinner"></div>
                            Logging in...
                        </>
                    ) : (
                        <>
                            <FaLock />
                            Login
                            <FaArrowRight />
                        </>
                    )}
                </button>

                <div className="login-options">
                    <div>
                        Don't have an account?
                        <button
                            type="button"
                            className="login-link"
                            onClick={onNavigateToRegister}
                        >
                            Sign up
                        </button>
                    </div>
                    <div>
                        Forgot password?
                        <button
                            type="button"
                            className="login-link"
                            onClick={onNavigateToForgotPassword}
                        >
                            Reset it
                        </button>
                    </div>
                </div>

                <div className="social-login">
                    <p>or continue with</p>
                    <div className="social-buttons">
                        <button type="button" className="social-button">
                            <FaGoogle /> Google
                        </button>
                        <button type="button" className="social-button">
                            <FaLinkedin /> LinkedIn
                        </button>
                        <button type="button" className="social-button">
                            <FaGithub /> GitHub
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default LoginForm;