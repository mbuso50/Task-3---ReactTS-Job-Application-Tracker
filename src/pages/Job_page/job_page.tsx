// src/pages/Job_page/job_page.tsx
import { useParams } from 'react-router-dom';
import { FaMapMarkerAlt, FaMoneyBillWave, FaClock, FaBuilding } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import type { Job } from '../../validation/types';
import './job_page.css';

const JobDetailsPage = () => {
    const { id } = useParams<{ id: string }>();
    const [job, setJob] = useState<Job | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchJobDetails = async () => {
            try {
                const response = await fetch(`http://localhost:3001/jobs/${id}`);
                if (!response.ok) throw new Error('Job not found');
                const data: Job = await response.json();
                setJob(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error');
            } finally {
                setLoading(false);
            }
        };

        fetchJobDetails();
    }, [id]);

    if (loading) return <div className="loading">Loading...</div>;
    if (error) return <div className="error">Error: {error}</div>;
    if (!job) return <div>Job not found</div>;

    return (
        <div className="job-details-container">
            <div className="job-header">
                <h1>{job.employmentType}</h1>
                <div className="company-info">
                    <FaBuilding className="icon" />
                    <span>{job.company}</span>
                </div>
            </div>

            <div className="job-meta">
                {job.location && (
                    <div className="meta-item">
                        <FaMapMarkerAlt className="icon" />
                        <span>{job.location}</span>
                    </div>
                )}
                {job.salary && (
                    <div className="meta-item">
                        <FaMoneyBillWave className="icon" />
                        <span>{job.salary}</span>
                    </div>
                )}
                {job.employmentType && (
                    <div className="meta-item">
                        <FaClock className="icon" />
                        <span>{job.employmentType}</span>
                    </div>
                )}
            </div>

            {job.description && (
                <div className="job-description">
                    <h2>Job Description</h2>
                    <p>{job.description}</p>
                </div>
            )}

            {job.requirements && job.requirements.length > 0 && (
                <div className="job-requirements">
                    <h2>Requirements</h2>
                    <ul>
                        {job.requirements.map((req: string, index: number) => (
                            <li key={index}>{req}</li>
                        ))}
                    </ul>
                </div>
            )}

            <button className="apply-button">Apply Now</button>
        </div>
    );
};

export default JobDetailsPage;