// src/validation/validation.tsx

/**************************************
 *           TYPE DEFINITIONS          *
 **************************************/

// Unified error interface
export interface FormErrors {
    [key: string]: string;
}

// Base auth form properties
export interface AuthFormProps {
    onSuccess?: () => void;
    onNavigate?: (path: string) => void;
    message?: string;
}

// Login Form specific types
export interface LoginFormProps extends AuthFormProps {
    onLoginSuccess?: () => void;
    onNavigateToRegister?: () => void;
    onNavigateToForgotPassword?: () => void;
    resetEmailSent?: boolean;
    registrationSuccess?: boolean;
}

// Registration Form specific types
export interface RegistrationFormProps extends AuthFormProps {
    onRegistrationSuccess?: () => void;
    onNavigateToLogin?: () => void;
}

// Forgot Password Form specific types
export interface ForgotPasswordFormProps extends AuthFormProps {
    onBackToLogin?: () => void;
}

/**************************************
 *         VALIDATION FUNCTIONS        *
 **************************************/

// Common field validation functions
const validateEmail = (email: string): string => {
    if (!email) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email address';
    return '';
};

const validatePassword = (password: string): string => {
    if (!password) return 'Password is required';
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter';
    if (!/[0-9]/.test(password)) return 'Password must contain at least one number';
    return '';
};

// Registration validation
export const validateRegistration = (formData: {
    fullName?: string;
    email: string;
    password: string;
    confirmPassword?: string;
}): FormErrors => {
    const errors: FormErrors = {};

    // Validate full name
    if (!formData.fullName?.trim()) {
        errors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
        errors.fullName = 'Name must be at least 2 characters';
    }

    // Validate email
    const emailError = validateEmail(formData.email);
    if (emailError) errors.email = emailError;

    // Validate password
    const passwordError = validatePassword(formData.password);
    if (passwordError) errors.password = passwordError;

    // Validate confirm password
    if (!formData.confirmPassword) {
        errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
    }

    return errors;
};

// Login validation
export const validateLogin = (formData: { email: string; password: string }): FormErrors => {
    const errors: FormErrors = {};

    // Validate email
    const emailError = validateEmail(formData.email);
    if (emailError) errors.email = emailError;

    // Basic password validation for login (less strict than registration)
    if (!formData.password) {
        errors.password = 'Password is required';
    }

    return errors;
};

// Forgot password validation
export const validateForgotPassword = (email: string): FormErrors => {
    const errors: FormErrors = {};
    const emailError = validateEmail(email);
    if (emailError) errors.email = emailError;
    return errors;
};

// Utility function to clear specific field error
export const clearFieldError = <T extends FormErrors>(
    errors: T,
    fieldName: keyof T
): T => {
    const newErrors = { ...errors };
    delete newErrors[fieldName];
    return newErrors;
};