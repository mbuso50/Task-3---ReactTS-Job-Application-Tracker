
import type { User } from '../validation/types';

const API_URL = 'http://localhost:3001';

export const AuthService = {
    async login(credentials: { email: string; password: string }): Promise<{ user: User; token: string }> {
        try {
            const response = await fetch(`${API_URL}/users`);
            if (!response.ok) throw new Error('Failed to fetch users');

            const users: User[] = await response.json();
            const user = users.find(u =>
                u.email === credentials.email &&
                u.password === credentials.password
            );

            if (!user) throw new Error('Invalid credentials');

            const token = this.generateMockToken(user.id);
            return { user, token };
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    },

    // User CRUD Operations
    async getAllUsers(): Promise<User[]> {
        const response = await fetch(`${API_URL}/users`);
        return await response.json();
    },

    async getUserById(id: string): Promise<User> {
        const response = await fetch(`${API_URL}/users/${id}`);
        if (!response.ok) throw new Error('User not found');
        return await response.json();
    },

    async createUser(userData: Omit<User, 'id'>): Promise<User> {
        const response = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        if (!response.ok) throw new Error('Failed to create user');
        return await response.json();
    },

    async updateUser(id: string, userData: Partial<User>): Promise<User> {
        const response = await fetch(`${API_URL}/users/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        if (!response.ok) throw new Error('Failed to update user');
        return await response.json();
    },

    async deleteUser(id: string): Promise<void> {
        const response = await fetch(`${API_URL}/users/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete user');
    },

    async register(userData: Omit<User, 'id'>): Promise<User> {
        try {
            const users = await this.getAllUsers();
            if (users.some(u => u.email === userData.email)) {
                throw new Error('Email already registered');
            }

            return await this.createUser(userData);
        } catch (error) {
            console.error('Registration error:', error);
            throw error;
        }
    },

    generateMockToken(userId: string): string {
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
        const payload = btoa(JSON.stringify({
            sub: userId,
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24) // 24 hours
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
        if (typeof token !== 'string') return false;

        try {
            const parts = token.split('.');
            if (parts.length !== 3) return false;

            const payloadBase64 = parts[1];
            if (!payloadBase64 || typeof payloadBase64 !== 'string') return false;

            const payloadJson = atob(payloadBase64);
            const payload = JSON.parse(payloadJson);


            return typeof payload.exp === 'number' &&
                payload.exp > Math.floor(Date.now() / 1000);
        } catch (error) {
            console.error('Token validation error:', error);
            return false;
        }
    }
};