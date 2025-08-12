
export interface FormErrors {
    [key: string]: string;
}


export interface AuthFormProps {
    onSuccess?: () => void;
    onNavigate?: (path: string) => void;
    message?: string;
}


export interface LoginFormProps extends AuthFormProps {
    onLoginSuccess?: () => void;
    onNavigateToRegister?: () => void;
    onNavigateToForgotPassword?: () => void;
    resetEmailSent?: boolean;
    registrationSuccess?: boolean;
}


export interface ForgotPasswordFormProps extends AuthFormProps {
    onBackToLogin?: () => void;
}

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

export const validateRegistration = (formData: {
    fullName?: string;
    email: string;
    password: string;
    confirmPassword?: string;
}): FormErrors => {
    const errors: FormErrors = {};

    if (!formData.fullName?.trim()) {
        errors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
        errors.fullName = 'Name must be at least 2 characters';
    }

    const emailError = validateEmail(formData.email);
    if (emailError) errors.email = emailError;

    const passwordError = validatePassword(formData.password);
    if (passwordError) errors.password = passwordError;

    if (!formData.confirmPassword) {
        errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
    }

    return errors;
};

export const validateLogin = (formData: { email: string; password: string }): FormErrors => {
    const errors: FormErrors = {};

    const emailError = validateEmail(formData.email);
    if (emailError) errors.email = emailError;

    if (!formData.password) {
        errors.password = 'Password is required';
    }

    return errors;
};

export const validateForgotPassword = (email: string): FormErrors => {
    const errors: FormErrors = {};
    const emailError = validateEmail(email);
    if (emailError) errors.email = emailError;
    return errors;
};

export const clearFieldError = <T extends FormErrors>(
    errors: T,
    fieldName: keyof T
): T => {
    const newErrors = { ...errors };
    delete newErrors[fieldName];
    return newErrors;
};

export interface RegistrationFormProps {
    onRegistration: (userData: {
        fullName: string;
        email: string;
        password: string;
    }) => Promise<void>;
    loading: boolean;
    error: string | null;
    onNavigateToLogin: () => void;
}


export interface UserRegistrationData {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
}