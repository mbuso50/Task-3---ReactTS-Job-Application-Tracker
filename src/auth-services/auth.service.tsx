// src/auth-services/auth.service.ts
import type { User, UserApplication } from '../validation/types';

const API_URL = 'http://localhost:3001';

export const AuthService = {
    async login(credentials: { email: string; password: string }): Promise<{ user: User; token: string }> {
        try {
            const email = credentials.email.trim().toLowerCase();
            const password = credentials.password.trim();

            const response = await fetch(`${API_URL}/users`);
            if (!response.ok) throw new Error('Failed to fetch users');

            const users: User[] = await response.json();
            const user = users.find(u =>
                u.email.trim().toLowerCase() === email &&
                u.password === password
            );

            if (!user) throw new Error('Invalid email or password');

            const token = this.generateMockToken(user.id);
            return { user, token };
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    },

    async register(userData: Omit<User, 'id'>): Promise<User> {
        try {
            const email = userData.email.trim().toLowerCase();
            const normalizedData = { ...userData, email };

            const users = await this.getAllUsers();
            if (users.some(u => u.email.toLowerCase() === email)) {
                throw new Error('Email already registered');
            }

            const response = await fetch(`${API_URL}/users`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(normalizedData)
            });

            if (!response.ok) throw new Error('Registration failed');
            return await response.json();
        } catch (error) {
            console.error('Registration error:', error);
            throw error;
        }
    },

    async getAllUsers(): Promise<User[]> {
        const response = await fetch(`${API_URL}/users`);
        if (!response.ok) throw new Error('Failed to fetch users');
        return await response.json();
    },

    async getUserById(userId: string): Promise<User> {
        const response = await fetch(`${API_URL}/users/${userId}`);
        if (!response.ok) throw new Error('Failed to fetch user');
        return await response.json();
    },

    async updateUser(userId: string, userData: Partial<User>): Promise<User> {
        const response = await fetch(`${API_URL}/users/${userId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        if (!response.ok) throw new Error('Failed to update user');
        return await response.json();
    },

    async getUserApplications(userId: string): Promise<UserApplication[]> {
        const response = await fetch(`${API_URL}/users/${userId}/applications`);
        if (!response.ok) throw new Error('Failed to fetch applications');
        return await response.json();
    },

    async addApplicationToUser(userId: string, applicationId: string): Promise<User> {
        const user = await this.getUserById(userId);
        const updatedUser = {
            ...user,
            applications: [...(user.applications || []), applicationId]
        };
        return this.updateUser(userId, updatedUser);
    },

    generateMockToken(userId: string): string {
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
        const payload = btoa(JSON.stringify({
            sub: userId,
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24)
        }));
        return `${header}.${payload}.mock-signature`;
    },

    storeAuthData(token: string, user: User): void {
        localStorage.setItem('authToken', token);
        localStorage.setItem('currentUser', JSON.stringify(user));
    },

    getCurrentUser(): User | null {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    },

    getToken(): string | null {
        return localStorage.getItem('authToken');
    },

    logout(): void {
        localStorage.removeItem('authToken');
        localStorage.removeItem('currentUser');
    },

    isAuthenticated(): boolean {
        const token = this.getToken();
        if (!token || typeof token !== 'string') return false;

        try {
            const parts = token.split('.');
            if (parts.length !== 3) return false;

            const payloadPart = parts[1];
            if (!payloadPart) return false;

            const payload = JSON.parse(atob(payloadPart));
            return typeof payload.exp === 'number' &&
                payload.exp > Math.floor(Date.now() / 1000);
        } catch {
            return false;
        }
    }
};