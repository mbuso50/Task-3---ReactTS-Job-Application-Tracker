import React, { useState } from "react";
import { FaArrowLeft, FaCheck, FaEye, FaEyeSlash } from 'react-icons/fa';
import { validateRegistration } from '../../../validation/validation';
import type { FormErrors, RegistrationFormProps } from '../../../validation/validation';
import './registration.css';

export const Registration = ({
    onRegistration,
    loading,
    error,
    onNavigateToLogin
}: RegistrationFormProps) => {
    const [user, setUser] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [success, setSuccess] = useState(false);
    const [showPasswords, setShowPasswords] = useState({
        password: false,
        confirmPassword: false
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setUser(prev => ({ ...prev, [name]: value }));

        if (errors[name]) {
            const newErrors = { ...errors };
            delete newErrors[name];
            setErrors(newErrors);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validateRegistration(user);
        if (Object.keys(validationErrors).length > 0) {
            return setErrors(validationErrors);
        }

        try {
            await onRegistration({
                fullName: user.fullName,
                email: user.email,
                password: user.password
            });
            setSuccess(true);
        } catch (error) {
            setErrors({ submit: "Registration failed. Please try again." });
        }
    };

    const togglePassword = (field: 'password' | 'confirmPassword') => {
        setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
    };

    if (success) {
        return (
            <div className="registration-container">
                <div className="registration-background"></div>
                <div className="registration-form">
                    <div className="registration-success">
                        <FaCheck className="success-icon" />
                        <h2>Account Created!</h2>
                        <p>You can now log in with your credentials</p>
                        <button
                            className="registration-button"
                            onClick={onNavigateToLogin}
                        >
                            Continue to Login
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="registration-container">
            <div className="registration-background"></div>
            <form className="registration-form" onSubmit={handleSubmit}>
                <div className="registration-header">
                    <button
                        type="button"
                        className="back-button"
                        onClick={onNavigateToLogin}
                    >
                        <FaArrowLeft />
                    </button>
                    <h1>Create Account</h1>
                    <p>Join our community today</p>
                </div>

                {(errors.submit || error) && (
                    <div className="registration-error-message">
                        {errors.submit || error}
                    </div>
                )}

                <div className="form-group">
                    <label>Full Name</label>
                    <input
                        name="fullName"
                        type="text"
                        className={errors.fullName ? 'input-error' : ''}
                        placeholder="Your full name"
                        value={user.fullName}
                        onChange={handleChange}
                    />
                    {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        name="email"
                        type="email"
                        className={errors.email ? 'input-error' : ''}
                        placeholder="your@email.com"
                        value={user.email}
                        onChange={handleChange}
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <div className="password-input-container">
                        <input
                            name="password"
                            type={showPasswords.password ? "text" : "password"}
                            className={errors.password ? 'input-error' : ''}
                            placeholder="Create password"
                            value={user.password}
                            onChange={handleChange}
                        />
                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => togglePassword('password')}
                        >
                            {showPasswords.password ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                    {errors.password && <span className="error-message">{errors.password}</span>}
                </div>

                <div className="form-group">
                    <label>Confirm Password</label>
                    <div className="password-input-container">
                        <input
                            name="confirmPassword"
                            type={showPasswords.confirmPassword ? "text" : "password"}
                            className={errors.confirmPassword ? 'input-error' : ''}
                            placeholder="Repeat password"
                            value={user.confirmPassword}
                            onChange={handleChange}
                        />
                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => togglePassword('confirmPassword')}
                        >
                            {showPasswords.confirmPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                    {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                </div>

                <button
                    type="submit"
                    className="registration-button"
                    disabled={loading}
                >
                    {loading ? "Creating account..." : "Register"}
                </button>

                <div className="registration-footer">
                    Already have an account?{" "}
                    <button
                        type="button"
                        className="registration-link"
                        onClick={onNavigateToLogin}
                    >
                        Sign in
                    </button>
                </div>
            </form>
        </div>
    );
};