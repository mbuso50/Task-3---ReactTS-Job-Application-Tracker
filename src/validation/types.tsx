
export interface User {
    id: string;
    email: string;
    password: string;
    applications?: string[];
}

export interface JobPosting {
    id: string;
    userId: string;
    title: string;

    company: string;
    status: JobPostingStatus;
    date: string;
    location?: string;
    salary?: string;
    employmentType?: string;
    description?: string;
    requirements: string[];
    contactEmail?: string;
    companyWebsite?: string;
}

export interface UserApplication {
    id: string;
    jobId: string;
    userId: string;
    status: ApplicationStatus;
    appliedDate: string;
    jobTitle: string;
    company: string;
    notes?: string;
    resumeVersion?: string;
}

export type JobPostingStatus = 'Active' | 'Closed' | 'Applied' | 'Interviewed' | 'Rejected' | 'Offer';
export type ApplicationStatus = 'Submitted' | 'Interview' | 'Accepted' | 'Rejected' | 'Withdrawn';

export type Job = JobPosting;
export type DashboardApplication = UserApplication;
export type JobApplication = UserApplication;

export interface NewJobPosting {
    company: string;
    title: string;
    role?: string;
    status?: JobPostingStatus;
    date?: string;
    location?: string;
    salary?: string;
    employmentType?: string;
    description?: string;
    requirements: string[];
    contactEmail?: string;
    companyWebsite?: string;
}