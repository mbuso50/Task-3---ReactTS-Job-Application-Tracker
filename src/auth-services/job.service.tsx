// src/auth-services/job.service.ts
import type { JobPosting, NewJobPosting, UserApplication } from '../validation/types';
import { AuthService } from './auth.service';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const JobService = {
    async addJob(jobData: NewJobPosting): Promise<JobPosting> {
        try {
            const currentUser = AuthService.getCurrentUser();
            if (!currentUser?.id) throw new Error('User not found');

            const response = await fetch(`${API_URL}/jobs`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${AuthService.getToken()}`
                },
                body: JSON.stringify({
                    ...jobData,
                    userId: currentUser.id,
                    status: jobData.status || 'Active',
                    date: jobData.date || new Date().toISOString(),
                    requirements: jobData.requirements || []
                })
            });

            if (!response.ok) throw new Error(`Failed to post job: ${response.statusText}`);
            return await response.json();
        } catch (error) {
            console.error('JobService.addJob error:', error);
            throw error;
        }
    },

    async getJobById(jobId: string): Promise<JobPosting> {
        const response = await fetch(`${API_URL}/jobs/${jobId}`);
        if (!response.ok) throw new Error('Failed to fetch job');
        return await response.json();
    },

    async getJobsByUser(userId: string): Promise<JobPosting[]> {
        const response = await fetch(`${API_URL}/jobs?userId=${userId}`);
        if (!response.ok) throw new Error('Failed to fetch jobs');
        return await response.json();
    },

    async updateJob(jobToUpdate: JobPosting): Promise<JobPosting> {
        try {
            const response = await fetch(`${API_URL}/jobs/${jobToUpdate.id}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${AuthService.getToken()}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(jobToUpdate)
            });

            if (!response.ok) throw new Error(`Failed to update job: ${response.statusText}`);
            return await response.json();
        } catch (error) {
            console.error('JobService.updateJob error:', error);
            throw error;
        }
    },

    async deleteJob(jobId: string): Promise<void> {
        try {
            const response = await fetch(`${API_URL}/jobs/${jobId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${AuthService.getToken()}`
                }
            });

            if (!response.ok) throw new Error(`Failed to delete job: ${response.statusText}`);
        } catch (error) {
            console.error('JobService.deleteJob error:', error);
            throw error;
        }
    },

    async searchJobs(userId: string, searchText: string): Promise<JobPosting[]> {
        try {
            const response = await fetch(
                `${API_URL}/jobs?userId=${userId}&q=${encodeURIComponent(searchText)}`,
                {
                    headers: {
                        'Authorization': `Bearer ${AuthService.getToken()}`
                    }
                }
            );

            if (!response.ok) throw new Error(`Search failed: ${response.statusText}`);
            return await response.json();
        } catch (error) {
            console.error('JobService.searchJobs error:', error);
            throw error;
        }
    },

    async filterJobsByStatus(userId: string, statusFilter: string): Promise<JobPosting[]> {
        try {
            const response = await fetch(
                `${API_URL}/jobs?userId=${userId}&status=${encodeURIComponent(statusFilter)}`,
                {
                    headers: {
                        'Authorization': `Bearer ${AuthService.getToken()}`
                    }
                }
            );

            if (!response.ok) throw new Error(`Filter failed: ${response.statusText}`);
            return await response.json();
        } catch (error) {
            console.error('JobService.filterJobsByStatus error:', error);
            throw error;
        }
    },

    async applyForJob(jobId: string, applicationData: Omit<UserApplication, 'id' | 'jobId' | 'userId' | 'status' | 'appliedDate'>): Promise<UserApplication> {
        try {
            const currentUser = AuthService.getCurrentUser();
            if (!currentUser?.id) throw new Error('User not found');

            const job = await this.getJobById(jobId);

            const response = await fetch(`${API_URL}/applications`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${AuthService.getToken()}`
                },
                body: JSON.stringify({
                    jobId,
                    userId: currentUser.id,
                    status: 'Submitted',
                    appliedDate: new Date().toISOString(),
                    ...applicationData,
                    jobTitle: job.title,
                    company: job.company
                })
            });

            if (!response.ok) throw new Error('Failed to submit application');

            const newApplication = await response.json();
            await AuthService.addApplicationToUser(currentUser.id, newApplication.id);
            return newApplication;
        } catch (error) {
            console.error('Application error:', error);
            throw error;
        }
    },

    async getApplications(userId: string): Promise<UserApplication[]> {
        try {
            const response = await fetch(`${API_URL}/applications?userId=${userId}`, {
                headers: {
                    'Authorization': `Bearer ${AuthService.getToken()}`
                }
            });

            if (!response.ok) throw new Error(`Failed to fetch applications: ${response.statusText}`);
            return await response.json();
        } catch (error) {
            console.error('JobService.getApplications error:', error);
            throw error;
        }
    }
};