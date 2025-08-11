import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validateRegistration } from '../../../validation/validation';
import type { FormErrors } from '../../../validation/validation';
import './registration.css';
import { FaArrowLeft, FaCheck, FaEye, FaEyeSlash } from 'react-icons/fa';

export const Registration: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validateRegistration(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            setIsSubmitting(true);
            try {
                await new Promise(resolve => setTimeout(resolve, 1000));
                setSubmitSuccess(true);
                setTimeout(() => navigate("/login", { state: { registrationSuccess: true } }), 2000);
            } catch (error) {
                setErrors({ submit: "Registration failed. Please try again." });
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    const navigateToLogin = () => {
        navigate("/login");
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const toggleConfirmPasswordVisibility = () => {
        setShowConfirmPassword(!showConfirmPassword);
    };

    if (submitSuccess) {
        return (
            <div className="registration-container">
                <div className="registration-background"></div>
                <div className="registration-form">
                    <div className="registration-success">
                        <div className="success-icon">
                            <FaCheck />
                        </div>
                        <h2>Registration Successful!</h2>
                        <p>Thank you for registering. You can now log in to your account.</p>
                        <button
                            className="registration-button"
                            onClick={navigateToLogin}
                        >
                            Go to Login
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
                        onClick={navigateToLogin}
                    >
                        <FaArrowLeft />
                    </button>
                    <h1 className="registration-title">Create Account</h1>
                    <p className="registration-subtitle">Join our community today</p>
                </div>

                {errors.submit && (
                    <div className="registration-error-message" role="alert">
                        {errors.submit}
                    </div>
                )}

                <div className="form-group">
                    <label htmlFor="fullName" className="registration-label">
                        Full Name
                    </label>
                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        className={`registration-input ${errors.fullName ? 'input-error' : ''}`}
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                    />
                    {errors.fullName && (
                        <span className="error-message">{errors.fullName}</span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="email" className="registration-label">
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className={`registration-input ${errors.email ? 'input-error' : ''}`}
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && (
                        <span className="error-message">{errors.email}</span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="password" className="registration-label">
                        Password
                    </label>
                    <div className="password-input-container">
                        <input
                            id="password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            className={`registration-input ${errors.password ? 'input-error' : ''}`}
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                        <button
                            type="button"
                            className="password-toggle"
                            onClick={togglePasswordVisibility}
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                    {errors.password && (
                        <span className="error-message">{errors.password}</span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="confirmPassword" className="registration-label">
                        Confirm Password
                    </label>
                    <div className="password-input-container">
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            className={`registration-input ${errors.confirmPassword ? 'input-error' : ''}`}
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                        <button
                            type="button"
                            className="password-toggle"
                            onClick={toggleConfirmPasswordVisibility}
                        >
                            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                    {errors.confirmPassword && (
                        <span className="error-message">{errors.confirmPassword}</span>
                    )}
                </div>

                <button
                    type="submit"
                    className="registration-button"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Processing..." : "Register"}
                </button>

                <div className="registration-footer">
                    Already have an account?{" "}
                    <button
                        type="button"
                        className="registration-link"
                        onClick={navigateToLogin}
                    >
                        Log in
                    </button>
                </div>
            </form>
        </div>
    );
};