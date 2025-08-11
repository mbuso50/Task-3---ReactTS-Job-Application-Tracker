import React, { useState } from "react";
import { FaLock, FaArrowRight, FaGoogle, FaLinkedin, FaGithub } from "react-icons/fa";
import { validateLogin, clearFieldError } from '../../../validation/validation';
import type { FormErrors } from '../../../validation/validation';
import "./login_section.css";

interface LoginFormProps {
    onLoginSuccess?: () => void;
    onNavigateToRegister?: () => void;
    onNavigateToForgotPassword?: () => void;
}

export function LoginForm({
    onLoginSuccess,
    onNavigateToRegister,
    onNavigateToForgotPassword
}: LoginFormProps) {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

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
            setIsSubmitting(true);
            try {
                onLoginSuccess?.();
            } catch (error) {
                setErrors({
                    submit: "Login failed. Please check your credentials and try again."
                });
            } finally {
                setIsSubmitting(false);
            }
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

                {errors.submit && (
                    <div className="login-error-message" role="alert">
                        {errors.submit}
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
                </div>

                <button
                    type="submit"
                    className="login-button"
                    disabled={isSubmitting}
                >
                    <FaLock />
                    {isSubmitting ? "Logging in..." : "Login"}
                    <FaArrowRight />
                </button>

                <div className="login-footer">
                    Don't have an account?
                    <button
                        type="button"
                        className="login-link"
                        onClick={onNavigateToRegister}
                    >
                        Sign up
                    </button>
                </div>
                <div className="login-footer">
                    Forgot password?
                    <button
                        type="button"
                        className="login-link"
                        onClick={onNavigateToForgotPassword}
                    >
                        Reset it
                    </button>
                </div>

                <div className="social-login">
                    <div className="social-divider">or continue with</div>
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
}