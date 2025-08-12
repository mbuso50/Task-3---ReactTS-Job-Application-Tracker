import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { JobPosting } from '../../validation/types';
import { JobService } from '../../auth-services/job.service';
import JobCard from '../../components/Job/JobCard';
import JobFilter from '../../components/Job/JobFilter';
import JobForm from '../../components/Job/JobForm';
import StatusSummary from '../../components/StatusSummary/StatusSummary';
import './dashord-page.css';

const DashboardPage = () => {
    const [jobs, setJobs] = useState<JobPosting[]>([]);
    const [filteredJobs, setFilteredJobs] = useState<JobPosting[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
                if (!currentUser.id) throw new Error('User not found');
                const jobsData = await JobService.getJobsByUser(currentUser.id);
                setJobs(jobsData);
                setFilteredJobs(jobsData);
            } catch (err) {
                setError('Failed to load jobs');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchJobs();
    }, []);

    const handleAddJob = async (jobData: Omit<JobPosting, 'id' | 'userId'>) => {
        try {
            const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
            if (!currentUser.id) throw new Error('User not found');

            const completeJob: Omit<JobPosting, 'id'> = {
                ...jobData,
                userId: currentUser.id,
                requirements: jobData.requirements || [],
                date: jobData.date || new Date().toISOString()
            };

            const newJob = await JobService.addJob(completeJob);
            setJobs(prev => [...prev, newJob]);
            setFilteredJobs(prev => [...prev, newJob]);
            setShowForm(false);
        } catch (err) {
            setError('Failed to add job');
            console.error(err);
        }
    };

    const handleDeleteJob = async (id: string) => {
        try {
            await JobService.deleteJob(id);
            const updatedJobs = jobs.filter(job => job.id !== id);
            setJobs(updatedJobs);
            setFilteredJobs(updatedJobs);
        } catch (err) {
            setError('Failed to delete job');
            console.error(err);
        }
    };

    const handleFilter = (filter: { status?: string; search?: string }) => {
        let result = [...jobs];
        if (filter.status) {
            result = result.filter(job => job.status === filter.status);
        }
        if (filter.search) {
            const searchTerm = filter.search.toLowerCase();
            result = result.filter(
                job => job.company.toLowerCase().includes(searchTerm) ||
                    job.title.toLowerCase().includes(searchTerm)
            );
        }
        setFilteredJobs(result);
    };

    if (isLoading) return <div className="loading">Loading...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Job Application Tracker</h1>
                <button
                    className="add-job-button"
                    onClick={() => setShowForm(true)}
                >
                    + Add New Job
                </button>
            </header>

            <StatusSummary jobs={jobs} />

            <JobFilter onFilter={handleFilter} />

            {showForm && (
                <div className="form-modal">
                    <div className="form-content">
                        <JobForm
                            onSubmit={handleAddJob}
                            onCancel={() => setShowForm(false)}
                        />
                    </div>
                </div>
            )}

            <div className="jobs-grid">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            onDelete={() => job.id && handleDeleteJob(job.id)}
                            onClick={() => job.id && navigate(`/jobs/${job.id}`)}
                        />
                    ))
                ) : (
                    <div className="no-jobs">No jobs found. Add your first job application!</div>
                )}
            </div>
        </div>
    );
};

export default DashboardPage;