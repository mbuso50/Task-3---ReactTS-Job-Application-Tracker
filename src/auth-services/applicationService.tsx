
import type { DashboardApplication } from '../validation/types';
export const ApplicationService = {
    async createApplication(newAppData: Omit<DashboardApplication, 'id'>): Promise<DashboardApplication> {
        const response = await fetch('http://localhost:3001/applications', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(newAppData)
        });
        return await response.json();
    },

    async getApplications(): Promise<DashboardApplication[]> {
        const response = await fetch('http://localhost:3001/applications', {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        return await response.json();
    },

    async getApplication(id: number): Promise<DashboardApplication> {
        const response = await fetch(`http://localhost:3001/applications/${id}`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        return await response.json();
    },

    async updateApplication(id: number, appData: DashboardApplication): Promise<DashboardApplication> {
        const response = await fetch(`http://localhost:3001/applications/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(appData)
        });
        return await response.json();
    },

    async patchApplication(id: number, partialData: Partial<DashboardApplication>): Promise<DashboardApplication> {
        const response = await fetch(`http://localhost:3001/applications/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(partialData)
        });
        return await response.json();
    },

    async deleteApplication(id: number): Promise<void> {
        await fetch(`http://localhost:3001/applications/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
    }
};