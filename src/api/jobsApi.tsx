import type { Job } from '../validation/types';

const API_URL = 'http://localhost:3001/jobs';

export const fetchJob = async (id: string): Promise<Job> => {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error('Job not found');
    return response.json();
};

export const fetchJobs = async (params?: {
    userId?: string;
    status?: string;
    q?: string;
    _sort?: string;
    _order?: 'asc' | 'desc';
}): Promise<Job[]> => {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    const response = await fetch(`${API_URL}?${query}`);
    return response.json();
};

export const addJob = async (job: Omit<Job, 'id'>): Promise<Job> => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(job),
    });
    return response.json();
};

export const updateJob = async (id: string, job: Partial<Job>): Promise<Job> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(job),
    });
    return response.json();
};

export const deleteJob = async (id: string): Promise<void> => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
};
