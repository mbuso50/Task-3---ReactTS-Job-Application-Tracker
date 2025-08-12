// src/auth-services/UserContext.tsx
import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthService } from './auth.service';
import type { User, UserApplication } from '../validation/types';

type AuthContextType = {
    user: User | null;
    loading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<boolean>;
    register: (userData: Omit<User, 'id'>) => Promise<boolean>;
    logout: () => void;
    updateUser: (userData: Partial<User>) => void;
    applications: UserApplication[];
    fetchApplications: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [applications, setApplications] = useState<UserApplication[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                const currentUser = AuthService.getCurrentUser();
                if (currentUser) {
                    setUser(currentUser);
                    await fetchApplications();
                }
            } catch (error) {
                console.error('Auth initialization error:', error);
            } finally {
                setLoading(false);
            }
        };
        initializeAuth();
    }, []);

    const fetchApplications = async () => {
        if (!user?.id) return;
        try {
            const apps = await AuthService.getUserApplications(user.id);
            setApplications(apps);
        } catch (error) {
            console.error('Failed to fetch applications:', error);
        }
    };

    const handleAuthSuccess = (authResult: { token: string; user: User }) => {
        AuthService.storeAuthData(authResult.token, authResult.user);
        setUser(authResult.user);
        fetchApplications();
        navigate('/dashboard');
    };

    const login = async (email: string, password: string) => {
        setLoading(true);
        setError(null);
        try {
            const authResult = await AuthService.login({ email, password });
            handleAuthSuccess(authResult);
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Login failed');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData: Omit<User, 'id'>) => {
        setLoading(true);
        setError(null);
        try {
            const newUser = await AuthService.register(userData);
            const token = AuthService.generateMockToken(newUser.id);
            handleAuthSuccess({ token, user: newUser });
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Registration failed');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        AuthService.logout();
        setUser(null);
        setApplications([]);
        navigate('/login');
    };

    const updateUser = (userData: Partial<User>) => {
        if (!user) return;
        const updatedUser = { ...user, ...userData };
        AuthService.storeAuthData(AuthService.getToken() || '', updatedUser);
        setUser(updatedUser);
    };

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            error,
            login,
            register,
            logout,
            updateUser,
            applications,
            fetchApplications
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within a UserProvider');
    }
    return context;
};